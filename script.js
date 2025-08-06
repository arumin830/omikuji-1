document.addEventListener('DOMContentLoaded', () => {
    const drawButton = document.getElementById('draw-button');
    const omikujiTsutsu = document.getElementById('omikuji-tsutsu');
    const resultDisplay = document.getElementById('result');

    const fortunes = {
        '大吉': 'fortune-daikichi',
        '中吉': 'fortune-chukichi',
        '小吉': 'fortune-shokichi',
        '吉': 'fortune-kichi',
        '末吉': 'fortune-suekichi',
        '凶': 'fortune-kyo'
    };
    const fortuneKeys = Object.keys(fortunes);
    const fortuneClasses = Object.values(fortunes);

    // 効果音の準備 (ガラガラ音)
    function playGaraGaraSound() {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();

        function createHitSound(startTime, frequency, gain) {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.type = 'sawtooth';
            oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime + startTime);
            gainNode.gain.setValueAtTime(gain, audioContext.currentTime + startTime);
            gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + startTime + 0.2);

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            oscillator.start(audioContext.currentTime + startTime);
            oscillator.stop(audioContext.currentTime + startTime + 0.2);
        }

        // 複数のヒット音をタイミングをずらして再生
        createHitSound(0, 100, 0.4);
        createHitSound(0.05, 120, 0.3);
        createHitSound(0.1, 90, 0.5);
        createHitSound(0.15, 150, 0.3);
        createHitSound(0.2, 110, 0.4);
        createHitSound(0.25, 130, 0.2);
        createHitSound(0.3, 100, 0.5);
        createHitSound(0.35, 140, 0.3);
        createHitSound(0.4, 120, 0.4);
    }

    // おみくじを引く処理
    drawButton.addEventListener('click', () => {
        playGaraGaraSound(); // ガラガラ音を再生

        // おみくじ筒を揺らすアニメーション
        omikujiTsutsu.classList.add('shake');
        setTimeout(() => {
            omikujiTsutsu.classList.remove('shake');

            // ランダムに運勢を選ぶ
            const randomIndex = Math.floor(Math.random() * fortuneKeys.length);
            const selectedFortune = fortuneKeys[randomIndex];
            const fortuneClass = fortunes[selectedFortune];

            // 以前の運勢クラスをすべて削除
            resultDisplay.classList.remove(...fortuneClasses);

            // 新しい運勢クラスを追加
            resultDisplay.classList.add(fortuneClass);

            // 結果を表示 (テキストのみ)
            resultDisplay.textContent = selectedFortune;

            // 大吉の場合にクラッカーエフェクトをトリガー
            if (selectedFortune === '大吉') {
                triggerCrackerEffect(resultDisplay);
            } else if (selectedFortune === '中吉') {
                triggerConfettiEffect(resultDisplay); // 中吉でカラフルな紙吹雪を呼び出す
            } else if (selectedFortune === '小吉') { 
                triggerSparkleEffect(resultDisplay); // 小吉で黄色のみのキラキラを呼び出す
            } else if (selectedFortune === '吉') { // 吉のエフェクト
                triggerRainCloudEffect(resultDisplay);
            } else if (selectedFortune === '末吉') {
                triggerRainEffect(resultDisplay);
            } else if (selectedFortune === '凶') {
                triggerRainEffect(resultDisplay);
                triggerLightningEffect(resultDisplay);
            }
        }, 1000); // アニメーションの時間に合わせて結果表示を遅らせる
    });

    function triggerRainCloudEffect(targetElement) {
        const cloudContainer = document.createElement('div');
        cloudContainer.style.position = 'absolute';
        cloudContainer.style.top = targetElement.offsetTop + targetElement.offsetHeight / 2 - 25 + 'px'; // 位置を微調整
        cloudContainer.style.left = targetElement.offsetLeft + targetElement.offsetWidth / 2 - 50 + 'px'; // 位置を微調整
        cloudContainer.style.width = '100px'; // 雲の幅をさらに小さく
        cloudContainer.style.height = '40px'; // 雲の高さをさらに小さく
        cloudContainer.style.overflow = 'hidden';
        cloudContainer.style.pointerEvents = 'none';
        cloudContainer.style.zIndex = '1'; // 他の要素より手前に配置
        document.body.appendChild(cloudContainer);

        const cloudColors = ['rgba(100, 100, 100, 0.7)', 'rgba(110, 110, 110, 0.7)', 'rgba(120, 120, 120, 0.7)'];
        const cloudSizes = [10, 20, 30]; // パーツのサイズを小さく

        for (let i = 0; i < 40; i++) { // パーツの数を減らす
            const cloudPart = document.createElement('div');
            cloudPart.classList.add('rain-cloud');
            cloudPart.style.backgroundColor = cloudColors[Math.floor(Math.random() * cloudColors.length)];
            const size = cloudSizes[Math.floor(Math.random() * cloudSizes.length)];
            cloudPart.style.width = size + 'px';
            cloudPart.style.height = size + 'px';
            cloudPart.style.left = (Math.random() * (cloudContainer.offsetWidth - size)) + 'px';
            cloudPart.style.top = (Math.random() * (cloudContainer.offsetHeight - size)) + 'px';
            
            // ランダムなborder-radiusでモクモク感を出す
            const r1 = Math.random() * 40 + 60; // 60-100%
            const r2 = Math.random() * 40 + 60;
            const r3 = Math.random() * 40 + 60;
            const r4 = Math.random() * 40 + 60;
            const r5 = Math.random() * 40 + 60;
            const r6 = Math.random() * 40 + 60;
            const r7 = Math.random() * 40 + 60;
            const r8 = Math.random() * 40 + 60;
            cloudPart.style.borderRadius = `${r1}% ${r2}% ${r3}% ${r4}% / ${r5}% ${r6}% ${r7}% ${r8}%`;

            cloudContainer.appendChild(cloudPart);
        }

        // アニメーション開始
        cloudContainer.style.opacity = 0; // 最初は透明
        cloudContainer.style.transform = 'scale(0.5)'; // 最初は小さく
        cloudContainer.style.transition = 'opacity 1s ease-out, transform 1s ease-out'; // アニメーション設定

        setTimeout(() => {
            cloudContainer.style.opacity = 1;
            cloudContainer.style.transform = 'scale(1)';
        }, 10);

        setTimeout(() => {
            cloudContainer.style.opacity = 0;
        }, 3000); // 3秒後にフェードアウト開始

        setTimeout(() => {
            cloudContainer.remove();
        }, 4000); // 4秒後にコンテナを削除
    }

    function triggerSparkleEffect(targetElement) {
        const sparkleContainer = document.createElement('div');
        sparkleContainer.style.position = 'absolute';
        sparkleContainer.style.top = targetElement.offsetTop + 'px';
        sparkleContainer.style.left = targetElement.offsetLeft + 'px';
        sparkleContainer.style.width = targetElement.offsetWidth + 'px';
        sparkleContainer.style.height = targetElement.offsetHeight + 'px';
        sparkleContainer.style.overflow = 'hidden';
        sparkleContainer.style.pointerEvents = 'none';
        document.body.appendChild(sparkleContainer);

        const colors = ['#FFD700', '#FFFF00', '#FFEA00']; // 黄色系のキラキラ色のみ

        for (let i = 0; i < 40; i++) { // キラキラの数を調整
            const sparkle = document.createElement('div');
            sparkle.classList.add('sparkle-particle');
            sparkle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            sparkle.style.width = (Math.random() * 5 + 3) + 'px'; // 3pxから8px (少し大きく)
            sparkle.style.height = (Math.random() * 5 + 3) + 'px';
            sparkle.style.borderRadius = '50%';
            sparkle.style.position = 'absolute';
            sparkle.style.left = (Math.random() * targetElement.offsetWidth) + 'px';
            sparkle.style.top = (Math.random() * targetElement.offsetHeight) + 'px';
            sparkle.style.opacity = 0;
            sparkleContainer.appendChild(sparkle);

            const animationDuration = Math.random() * 1 + 0.5; // 0.5秒から1.5秒
            const delay = Math.random() * 0.5; // 0秒から0.5秒の遅延

            setTimeout(() => {
                sparkle.style.transition = `transform ${animationDuration}s ease-out, opacity ${animationDuration}s ease-out`;
                sparkle.style.transform = `scale(1) rotate(${Math.random() * 360}deg)`; // 1倍に拡大 (さらに小さく)
                sparkle.style.opacity = 1;
            }, delay * 1000);

            setTimeout(() => {
                sparkle.style.opacity = 0;
            }, (delay + animationDuration) * 1000);
        }

        setTimeout(() => {
            sparkleContainer.remove();
        }, 2000);
    }

    function triggerLightningEffect(targetElement) {
        const lightningContainer = document.createElement('div');
        lightningContainer.style.position = 'absolute';
        lightningContainer.style.top = targetElement.offsetTop - 100 + 'px'; // 凶の字より上から開始
        lightningContainer.style.left = targetElement.offsetLeft + 'px';
        lightningContainer.style.width = targetElement.offsetWidth + 'px';
        lightningContainer.style.height = targetElement.offsetHeight + 200 + 'px'; // 凶の字より下まで
        lightningContainer.style.overflow = 'hidden';
        lightningContainer.style.pointerEvents = 'none';
        document.body.appendChild(lightningContainer);

        for (let i = 0; i < 20; i++) { // 20個の稲妻の破片を生成 (数を増やす)
            const lightning = document.createElement('div');
            lightning.classList.add('lightning-particle');
            lightning.style.backgroundColor = '#FFFF00'; // 稲妻の色
            lightning.style.width = (Math.random() * 8 + 8) + 'px'; // 8pxから16px (少し幅を広く)
            lightning.style.height = (Math.random() * 40 + 40) + 'px'; // 40pxから80px (長く)
            lightning.style.left = (Math.random() * lightningContainer.offsetWidth) + 'px';
            lightning.style.top = (Math.random() * lightningContainer.offsetHeight) + 'px';
            lightning.style.transform = `rotate(${Math.random() * 120 - 60}deg)`; // -60度から60度で回転 (より大きく)
            lightningContainer.appendChild(lightning);

            const delay = Math.random() * 0.3; // 0秒から0.3秒の遅延

            setTimeout(() => {
                lightning.style.opacity = 1;
            }, delay * 1000);

            setTimeout(() => {
                lightning.style.opacity = 0;
            }, (delay + 0.3) * 1000); // 0.3秒後に消える (長く)
        }

        setTimeout(() => {
            lightningContainer.remove();
        }, 1000); // 1秒後にコンテナを削除 (長く)
    }

    function triggerCrackerEffect(targetElement) {
        const crackerContainer = document.createElement('div');
        crackerContainer.style.position = 'absolute';
        crackerContainer.style.top = targetElement.offsetTop + 'px';
        crackerContainer.style.left = targetElement.offsetLeft + 'px';
        crackerContainer.style.width = targetElement.offsetWidth + 'px';
        crackerContainer.style.height = targetElement.offsetHeight + 'px';
        crackerContainer.style.overflow = 'hidden';
        crackerContainer.style.pointerEvents = 'none'; // クリックイベントを透過
        document.body.appendChild(crackerContainer);

        // クラッカーのイラストを追加
        const crackerImage = document.createElement('img');
        crackerImage.src = 'https://illustmansion.com/sites/default/files/illustrations/:cracker-02.png'; // クラッカー画像のURL
        crackerImage.style.position = 'absolute';
        crackerImage.style.width = '180px'; // 画像のサイズ調整 (さらに大きく)
        crackerImage.style.height = 'auto';
        crackerImage.style.left = (targetElement.offsetWidth / 2 - 90) + 'px'; // 中央に配置
        crackerImage.style.top = (targetElement.offsetHeight / 2 - 90) + 'px';
        crackerImage.style.opacity = 1;
        crackerImage.style.transition = 'opacity 0.5s ease-out';
        crackerContainer.appendChild(crackerImage);


        const colors = ['#FFD700', '#FF6347', '#ADFF2F', '#1E90FF', '#FF1493']; // クラッカーの色

        for (let i = 0; i < 150; i++) { // 150個のクラッカー片を生成 (数を増やす)
            const cracker = document.createElement('div');
            cracker.classList.add('cracker-particle');
            cracker.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            cracker.style.width = (Math.random() * 15 + 10) + 'px'; // 10pxから25px (さらに大きく)
            cracker.style.height = (Math.random() * 15 + 10) + 'px';
            cracker.style.left = (targetElement.offsetWidth / 2) + 'px';
            cracker.style.top = (targetElement.offsetHeight / 2) + 'px';
            cracker.style.opacity = 1;
            crackerContainer.appendChild(cracker);

            const angle = Math.random() * Math.PI * 2; // 0から360度のランダムな角度
            const distance = Math.random() * 300 + 200; // 200pxから500pxの距離 (広範囲に)
            const translateX = Math.cos(angle) * distance;
            const translateY = Math.sin(angle) * distance;

            // ここでsetTimeoutを使って、opacity: 0 への変更を遅らせる
            setTimeout(() => {
                cracker.style.transform = `translate(${translateX}px, ${translateY}px)`;
                cracker.style.opacity = 0;
            }, 10);
        }

        setTimeout(() => {
            crackerContainer.remove();
        }, 1500); // 1.5秒後にコンテナを削除
    }

    function triggerConfettiEffect(targetElement) {
        const confettiContainer = document.createElement('div');
        confettiContainer.style.position = 'absolute';
        confettiContainer.style.top = targetElement.offsetTop + 'px';
        confettiContainer.style.left = targetElement.offsetLeft + 'px';
        confettiContainer.style.width = targetElement.offsetWidth + 'px';
        confettiContainer.style.height = targetElement.offsetHeight + 'px';
        confettiContainer.style.overflow = 'hidden';
        confettiContainer.style.pointerEvents = 'none';
        document.body.appendChild(confettiContainer);

        const colors = ['#FFD700', '#FF6347', '#ADFF2F', '#1E90FF', '#FF1493'];

        for (let i = 0; i < 50; i++) { // 50個の紙吹雪片を生成 (数を増やす)
            const confetti = document.createElement('div');
            confetti.classList.add('cracker-particle'); // 同じスタイルを再利用
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = (Math.random() * 8 + 8) + 'px'; // 8pxから16px (大きく)
            confetti.style.height = (Math.random() * 8 + 8) + 'px';
            confetti.style.left = (Math.random() * targetElement.offsetWidth) + 'px';
            confetti.style.top = (Math.random() * targetElement.offsetHeight) + 'px';
            confetti.style.opacity = 1;
            confettiContainer.appendChild(confetti);

            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 150 + 50; // 50pxから200pxの距離 (広範囲に)
            const translateX = Math.cos(angle) * distance;
            const translateY = Math.sin(angle) * distance;

            setTimeout(() => {
                confetti.style.transform = `translate(${translateX}px, ${translateY}px)`;
                confetti.style.opacity = 0;
            }, 10);
        }

        setTimeout(() => {
            confettiContainer.remove();
        }, 1500); // 1.5秒後にコンテナを削除
    }

    function triggerKyoEffect(targetElement) {
        const kyoContainer = document.createElement('div');
        kyoContainer.style.position = 'absolute';
        kyoContainer.style.top = targetElement.offsetTop + 'px';
        kyoContainer.style.left = targetElement.offsetLeft + 'px';
        kyoContainer.style.width = targetElement.offsetWidth + 'px';
        kyoContainer.style.height = targetElement.offsetHeight + 'px';
        kyoContainer.style.overflow = 'hidden';
        kyoContainer.style.pointerEvents = 'none';
        document.body.appendChild(kyoContainer);

        for (let i = 0; i < 30; i++) { // 30個のしずくを生成
            const drop = document.createElement('div');
            drop.classList.add('kyo-drop-particle');
            drop.style.backgroundColor = 'rgba(100, 100, 255, 0.7)'; // 青みがかった半透明
            drop.style.width = (Math.random() * 3 + 3) + 'px'; // 3pxから6px
            drop.style.height = (Math.random() * 3 + 3) + 'px';
            drop.style.borderRadius = '50%';
            drop.style.left = (targetElement.offsetWidth / 2 + (Math.random() * 250 - 125)) + 'px'; // 左右にランダム配置 (範囲をさらに広げる)
            drop.style.top = (targetElement.offsetHeight / 2 + (Math.random() * 20 - 10)) + 'px';
            drop.style.opacity = 1;
            kyoContainer.appendChild(drop);

            const translateY = Math.random() * 400 + 300; // 300pxから700px下へ (さらに長く)
            const translateX = Math.random() * 400 - 200; // 左右にランダムに移動 (範囲をさらに広げる)

            setTimeout(() => {
                drop.style.transform = `translate(${translateX}px, ${translateY}px)`;
                drop.style.opacity = 0;
                drop.style.transition = `transform 1.5s ease-out, opacity 1.5s ease-out`; // アニメーション時間を長く
            }, 10);
        }

        setTimeout(() => {
            kyoContainer.remove();
        }, 1500); // 1.5秒後にコンテナを削除
    }

    function triggerRainEffect(targetElement) {
        const rainContainer = document.createElement('div');
        rainContainer.style.position = 'absolute';
        rainContainer.style.top = targetElement.offsetTop - 50 + 'px'; // 凶の字より上から開始
        rainContainer.style.left = targetElement.offsetLeft + 'px';
        rainContainer.style.width = targetElement.offsetWidth + 'px';
        rainContainer.style.height = targetElement.offsetHeight + 100 + 'px'; // 凶の字より下まで
        rainContainer.style.overflow = 'hidden';
        rainContainer.style.pointerEvents = 'none';
        document.body.appendChild(rainContainer);

        for (let i = 0; i < 50; i++) { // 50個の雨粒を生成
            const raindrop = document.createElement('div');
            raindrop.classList.add('rain-particle');
            raindrop.style.backgroundColor = 'rgba(50, 50, 200, 0.8)'; // 濃い青のしずく
            raindrop.style.width = (Math.random() * 5 + 5) + 'px'; // 5pxから10px
            raindrop.style.height = (Math.random() * 10 + 15) + 'px'; // 15pxから25px
            raindrop.style.borderRadius = '50% / 60% 60% 40% 40%'; // 雫の形
            raindrop.style.position = 'absolute';
            raindrop.style.left = (Math.random() * rainContainer.offsetWidth) + 'px';
            raindrop.style.top = (Math.random() * rainContainer.offsetHeight) + 'px';
            raindrop.style.opacity = 0;
            rainContainer.appendChild(raindrop);

            const animationDuration = Math.random() * 1 + 0.5; // 0.5秒から1.5秒
            const delay = Math.random() * 0.5; // 0秒から0.5秒の遅延

            setTimeout(() => {
                raindrop.style.transition = `transform ${animationDuration}s linear, opacity ${animationDuration}s linear`;
                raindrop.style.transform = `translateY(${rainContainer.offsetHeight + 50}px)`; // より下まで
                raindrop.style.opacity = 1;
            }, delay * 1000);

            // アニメーション終了後に要素を削除
            // アニメーション終了後に要素を削除
            setTimeout(() => {
                raindrop.remove();
            }, (delay + animationDuration) * 1000 + 1000); // 1秒長く表示
        }

        setTimeout(() => {
            rainContainer.remove();
        }, 3000); // 3秒後にコンテナを削除
    }
});