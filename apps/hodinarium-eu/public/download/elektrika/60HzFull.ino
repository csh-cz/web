extern "C" {
#include "user_interface.h"
}

#include <EEPROM.h>
#include <ESP8266WiFi.h>
#include <ESP8266WebServer.h>

// ================= PINY =================
#define PIN_ZC   1   // RX (zero-cross optočlen)
#define PIN_OUT1 0
#define PIN_OUT2 2

// ================= VÝSTUP =================
volatile bool state = false;

// základní čas (60 Hz)
const uint32_t BASE_PERIOD_US = 8333; // půlperioda

// ================= PLL =================
float pll = 0.0;          // rychlá korekce
float drift = 0.0;        // pomalý drift
const float alpha = 0.02;
const float driftAlpha = 0.00001;
const float gain = 120.0;

// ================= USER KALIBRACE =================
float userSecPerDay = 0;
float userPPM = 0;

// ================= SYNCHRO =================
volatile uint32_t lastZC = 0;
volatile bool syncOK = false;
uint32_t lastValidZC = 0;

// ================= TIMER =================
volatile uint32_t halfPeriod_us = BASE_PERIOD_US;

// ================= WEB =================
ESP8266WebServer server(80);
bool webEnabled = false;
uint32_t webStart = 0;
String ssid;

// ================= Halvička WEBU===========
String html_hlav =
  "<!DOCTYPE html><html><head>"
  "<meta name='viewport' content='width=device-width, initial-scale=1'>"
  "<style>"
  "body{font-family:Arial;text-align:center;background:#f2f2f2;margin:0;padding:20px;}"
  ".box{background:white;padding:20px;border-radius:10px;"
  "box-shadow:0 0 10px rgba(0,0,0,0.2);max-width:400px;margin:auto;}"
  "input{width:30%;padding:10px;font-size:18px;margin:10px 0;}"
  "button{width:100%;padding:12px;font-size:18px;"
  "margin:5px 0;border:none;border-radius:5px;}"
  ".blue{background:#007BFF;color:white;}"
  ".red{background:#cc0000;color:white;}"
  ".gray{background:#777;color:white;}"
  "</style></head><body>";

// ================= TIMER ISR =================
void IRAM_ATTR onTimer() {
  state = !state;
  if (state) {
    GPIO_REG_WRITE(GPIO_OUT_W1TC_ADDRESS, (1 << PIN_OUT2));
    GPIO_REG_WRITE(GPIO_OUT_W1TS_ADDRESS, (1 << PIN_OUT1));
  } else {
    GPIO_REG_WRITE(GPIO_OUT_W1TC_ADDRESS, (1 << PIN_OUT1));
    GPIO_REG_WRITE(GPIO_OUT_W1TS_ADDRESS, (1 << PIN_OUT2));
  }
  timer1_write(halfPeriod_us * 5); // škálování pro ESP timer
}

// ================= PLL JÁDRO =================
void pll_update(uint32_t period_us) {
  if (period_us < 7000 || period_us > 10000) return;

  float error = (period_us - 10000.0) / 10000.0;
  // rychlá smyčka
  pll += error * alpha;
  pll *= 0.999;

  // pomalý drift
  drift += error * driftAlpha;

  // výsledná korekce
  float total = pll * gain + drift * 1000.0; // - userPPM * 0.04166;

  // převod na čas
  float corrected = BASE_PERIOD_US + total;

  if (corrected < 7000) corrected = 7000;
  if (corrected > 10000) corrected = 10000;

  halfPeriod_us = (uint32_t)corrected;

  syncOK = true;
  lastValidZC = micros();
}

// ================= ZERO CROSS ISR =================
void IRAM_ATTR zeroCrossISR() {
  uint32_t now = micros();
  uint32_t period = now - lastZC;
  lastZC = now;
  pll_update(period);
}

// ================= EEPROM =================
void applyUserCorrection() {
  float userCorrection = userPPM * 0.04166;
  float corrected = BASE_PERIOD_US - userCorrection;
  if (corrected < 7000) corrected = 7000;
  if (corrected > 10000) corrected = 10000;
  noInterrupts();
  halfPeriod_us = (uint32_t)corrected;
  interrupts();
}

void loadEEPROM() {
  EEPROM.begin(64);
  EEPROM.get(0, userSecPerDay);
  if (isnan(userSecPerDay)) userSecPerDay = 0;
  userPPM = userSecPerDay / 86400.0 * 1e6;
}

void saveEEPROM() {
  EEPROM.put(0, userSecPerDay);
  EEPROM.commit();
}

// ================= WEB =================
void handleRoot() {
  String s =
    "<h2>PLL Kalibrace " + String(ssid) + "</h2>"
    "<p>user sec/day: " + String(userSecPerDay, 4) + "</p>"
    "<form action='/set'>"
    "<input name='s'> "
    "<input type='submit'>"
    "</form>";

  server.send(200, "text/html", html_hlav + s);
}

void handleSet() {
  if (server.hasArg("s")) {
    float userSecPerDay_pom = server.arg("s").toFloat();
    if ( abs( userSecPerDay_pom ) > 600 ) userSecPerDay_pom =0; // max +- 10 minut
    userSecPerDay += userSecPerDay_pom;
    userPPM = userSecPerDay / 86400.0 * 1e6;
    saveEEPROM();
    applyUserCorrection( );
//    Serial.println("handleSet");
//    Serial.println(userSecPerDay);
//    Serial.println(halfPeriod_us);
  }
  String refre  =  "<!DOCTYPE HTML><html><head><meta content=\"text/html; charset=ISO-8859-1\" http-equiv=\"content-type\">";
  refre += "<meta http-equiv=\"refresh\" content=\"1; url=/\">";
  refre += "<body><big><h1> PROVEDENO</h1></big></body></html>";

  server.send(200, "text/html", refre);
}

void startWeb() {

  WiFi.mode(WIFI_AP);
  delay(100);
  WiFi.softAP(ssid.c_str());
  server.on("/", handleRoot);
  server.on("/set", handleSet);
  server.begin();
  webEnabled = true;
  webStart = millis();
}

// ================= SETUP =================
void setup() {

//  Serial.begin(74800);
//  Serial.println(" ");
//  Serial.println(" 60 Hz");
//  Serial.println(" ");

  pinMode(PIN_OUT1, OUTPUT);
  pinMode(PIN_OUT2, OUTPUT);

  //  pinMode(PIN_ZC, INPUT);
  //  attachInterrupt(digitalPinToInterrupt(PIN_ZC), zeroCrossISR, RISING);

  timer1_isr_init();
  timer1_attachInterrupt(onTimer);
  timer1_enable(TIM_DIV16, TIM_EDGE, TIM_SINGLE);
  /*
      s děličkou 16 ; 80 MHz / 16 = 5 MHz 1 tick = 1 / 5 MHz = 0.2 µs
      timer běží na 5 MHz
      TIM_EDGE = spustí ISR při dosažení hodnoty (edge)
      TIM_SINGLE = jednorázový timer; po vyvolání ISR se zastaví; musí se znovu spustit
  */
  loadEEPROM();
//  Serial.println(userSecPerDay);
//  Serial.println(halfPeriod_us);
  applyUserCorrection();
//  Serial.println(halfPeriod_us);
  timer1_write(halfPeriod_us * 5);
//  Serial.println(halfPeriod_us * 5);
//  Serial.println("-----------------");
  // MAC pro identifikaci
  String mac = WiFi.macAddress();
  mac.replace(":", "");
  ssid = "60Hz_" + mac.substring(8); // jen poslední 4 znaky bez ":"
  startWeb();
}

// ================= LOOP =================
void loop() {
  if (webEnabled)   server.handleClient();
  //  if (startup && !syncOK)   updateStartup();
  if (syncOK && (micros() - lastValidZC > 50000)) syncOK = false; // watchdog sync

  // auto stop web
  if (webEnabled && millis() - webStart > 600000) {
    server.stop();
    WiFi.softAPdisconnect(true);
    webEnabled = false;
  }
}
