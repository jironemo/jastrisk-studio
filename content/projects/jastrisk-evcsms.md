# EV Charging Station Management System (Jastrisk EVCSMS)

- **Repository**: [jastrisk-evcsms](https://github.com/jironemo/jastrisk-evcsms)
- **Developer**: Jastrisk Software ([Aung Khaing Khant](https://www.facebook.com/aungkhaingkhant.dev))
- **Tech Stack**: Java 21, Spring Boot 4, OCPP 1.2 / 1.5 / 1.6J (SOAP & WebSocket JSON), MySQL, jOOQ, Flyway, JSP, Apache POI (`.xlsx`)
- **Timezone**: `Asia/Yangon`

## Overview

Built on SteVe and customized for Myanmar EV charging hubs and EV taxi fleets, **Jastrisk EVCSMS** provides real-time OCPP charger telemetry, fleet RFID/tag access control, battery State of Charge (`SoC %`) tracking, plate-differentiated MMK billing, printable ESC thermal receipt previews, and daily energy Excel exports.

## Key Capabilities

### OCPP Station Control & Telemetry
- **Multi-Protocol OCPP Support**: Supports OCPP 1.2, 1.5, and 1.6 (SOAP and JSON-over-WebSocket), including OCPP 1.6J Security Profiles and certificate management.
- **Live Charge Point Status**: Tracks station heartbeats and connector states (`Available`, `Charging`, `Preparing`, `Reserved`, `Finishing`) with instant StopTransaction UI notifications.
- **Fleet Users, OCPP Tags & Reservations**: Manages drivers, RFID authorization tags, concurrency limits, and connector reservations.

### EV Taxi Billing, Receipts & Reporting
- **Plate-Color MMK Tariff Engine**: Separate configurable per-kWh MMK rates for Red (commercial/taxi) and Black (private) license plates in system settings.
- **ESC Thermal Receipt Preview**: Interactive plate-color/number modal and printable charging receipt showing ChargeBox/connector, plate details, start–end `SoC %`, `kWh` consumed, and billed `MMK`.
- **Energy Reports & APIs**: Monthly Daily Energy Consumption `.xlsx` exports, transaction CSV reports, and OpenAPI/Swagger endpoints.

## Screenshots

1. `assets/images/projects/jastrisk-evcsms/01.png` — Operations Dashboard with live counts for charge points, OCPP tags, users, reservations, active sessions, heartbeats, and charger statuses.
2. `assets/images/projects/jastrisk-evcsms/02.png` — Live Charge Point Status table across stations with ChargeBox/status filtering.
3. `assets/images/projects/jastrisk-evcsms/03.png` — Charge Point Overview directory managing OCPP 1.6J chargers and last heartbeat timestamps.
4. `assets/images/projects/jastrisk-evcsms/04.png` — Charging Transactions table with Daily Energy Consumption form, Energy (`kWh`), live `SoC %`, and Billing Amount (`MMK`).
5. `assets/images/projects/jastrisk-evcsms/05.png` — Transaction Details with Red/Black plate selector, ESC Preview charging receipt (`MINGALAR PAR / EV Charging Station`), and intermediate meter values.
