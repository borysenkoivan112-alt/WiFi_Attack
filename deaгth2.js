function main() {
    while (true) {
        // Свежее сканирование
        var networks = wifi.scan();

        // Защита: иногда скани возвращает пусто/undefined — не падаем, а пробуем снова
        if (!networks || networks.length === 0) {
            dialog.info("No networks found");
            delay(500);
            continue;
        }

        // Список имён сетей
        var ssids = [];
        for (var i = 0; i < networks.length; i++) {
            ssids.push(networks[i].SSID);
        }

        // 1) Выбор сети
        var chosen = dialog.choice(ssids);
        if (!chosen) {
            break;   // Esc в списке -> выход из скрипта
        }

        // Находим объект выбранной сети
        var info = null;
        for (var j = 0; j < networks.length; j++) {
            if (networks[j].SSID === chosen) {
                info = networks[j];
                break;
            }
        }
        if (info === null) {
            continue;
        }

        // 2) ПОДМЕНЮ действий для выбранной сети
        var action = dialog.choice(["Information", "Disconnect my device", "Attack network"]);
        if (!action) {
            continue;   // назад к списку сетей
        }

        // --- Действие: показать информацию ---
        if (action === "Information") {
            display.fill(display.color(127, 0, 127)); // Фиолетовый фон
            display.setTextColor(display.color(255, 255, 255)); // Белый текст
            display.setTextSize(1); // Размер текста
            display.setTextAlign("center", "center");

            display.drawText("Network: " + info.SSID, 120, 20);
            display.drawText("MAC: " + info.MAC, 120, 40);
            display.drawText("Security: " + info.encryptionType, 120, 60);
            display.drawText("Press any key = back", 120, 120);

            delay(300);
            while (!keyboard.getAnyPress()) {
                delay(50);
            }

        // --- Действие: отключить МОЁ устройство ---
        } else if (action === "Disconnect my device") {
            wifi.disconnect();

            display.fill(display.color(127, 0, 127)); // Фиолетовый фон
            display.setTextColor(display.color(255, 255, 255)); // Белый текст
            display.setTextSize(1); // Размер текста
            display.setTextAlign("center", "center");

            display.drawText("My device disconnected", 120, 40);
            display.drawText("Press any key = back", 120, 120);

            delay(300);
            while (!keyboard.getAnyPress()) {
                delay(50);
            }

        // --- Действие: атака на выбранную сеть ---
        } else if (action === "Attack network") {
            // Здесь будем отправлять пакет подключения к Wi-Fi
            // Для этого используем модуль subghz
            var ssid = info.SSID;
            var password = info.password; // Замените на реальный пароль сети
            var channel = info.channel; // Получим канал из сканирования

            subghz.setFrequency(channel * 1000000);

            // Создаем пакет подключения к Wi-Fi
            var packet = createWifiConnectionPacket(ssid, password);
            subghz.transmitFile("wifi_packet.bin", packet);

            display.fill(display.color(127, 0, 127)); // Фиолетовый фон
            display.setTextColor(display.color(255, 255, 255)); // Белый текст
            display.setTextSize(1); // Размер текста
            display.setTextAlign("center", "center");

            display.drawText("Attack on " + ssid + " launched", 120, 40);
            display.drawText("Channel: " + channel, 120, 60);
            display.drawText("Packets sent: 1", 120, 80);
            display.drawText("Press any key = back", 120, 120);

            delay(300);
            while (!keyboard.getAnyPress()) {
                delay(50);
            }
        }
    }
}

function createWifiConnectionPacket(ssid, password) {
    // Здесь нужно создать и вернуть пакет подключения к Wi-Fi
    // Пакет будет зависеть от конкретной сети и её безопасности
    // Здесь можно использовать готовые пакеты или создать их вручную
    // Пример:
    // var packet = "some_binary_data";
    // return packet;
}

main();
