# Digital Twin for Precision Agriculture

## Project Overview

An IoT-based precision agriculture system that integrates
environmental monitoring, digital twin technology and
smart irrigation control.

The system estimates irrigation requirements using a
Water Requirement Index (WRI) and provides remote
monitoring and pump control.

## Objectives

- Monitor agricultural environmental conditions.
- Estimate water requirements using sensor data.
- Reduce unnecessary water consumption.
- Enable remote irrigation monitoring and control.
- Demonstrate digital twin technology in agriculture.

## Features

- Real-time temperature and humidity monitoring
- Soil moisture monitoring
- Rain detection
- Light intensity monitoring
- Water Requirement Index calculation
- Blynk IoT dashboard integration
- Remote water pump control
- Two-minute pump safety cutoff
- Interactive web-based simulation
- Responsive dashboard design

## Hardware Components

- ESP8266 NodeMCU
- DHT11 Sensor
- Soil Moisture Sensor
- Rain Sensor
- LDR Sensor
- Relay Module
- DC Water Pump
- Breadboard and Jumper Wires

## Technologies Used

- Embedded C/C++
- Arduino IDE
- Blynk IoT
- HTML5
- CSS3
- JavaScript
- GitHub Pages

## Water Requirement Index

WRI = 0.60S + 0.20T + 0.10L + 0.10R

| Parameter | Weight |
|---|---|
| Soil Dryness | 60% |
| Temperature Factor | 20% |
| Light Factor | 10% |
| Rainfall Factor | 10% |

The WRI is a prototype estimation index and does not
represent an exact volume of water.

## System Architecture

Sensors -> Microcontroller -> Data Processing
-> Digital Dashboard -> Irrigation Control

## Live Dashboard

https://ps9189.github.io/digital-twin-precision-agriculture/

The public dashboard uses simulated sensor readings.
It does not control physical irrigation hardware.

## How to Run

### Web Dashboard

1. Clone or download this repository.
2. Open the folder in Visual Studio Code.
3. Open index.html using Live Server.
4. Adjust the environmental parameters.
5. Observe the WRI and simulated pump status.

### Hardware Implementation

1. Install Arduino IDE.
2. Install the ESP8266 board package.
3. Install the required Blynk and DHT libraries.
4. Open the Arduino firmware.
5. Configure private Wi-Fi and Blynk credentials.
6. Connect the hardware and upload the firmware.

## Limitations

- Sensor calibration affects measurement accuracy.
- Internet connectivity is required for Blynk.
- WRI is a simplified estimation model.
- The public web dashboard is a simulation.

## Future Enhancements

- Machine learning-based irrigation prediction
- Weather forecast integration
- Crop-specific irrigation recommendations
- Historical data analysis
- Automated irrigation scheduling
- Cloud database integration

## Contributor

Parkesh S

## Firmware Source

https://github.com/jeevankumar-m/Smart-Irrigation-Project

## Disclaimer

This project is developed for academic and educational
purposes.