// 获取DOM元素
const redLight = document.getElementById('redLight');
const yellowLight = document.getElementById('yellowLight');
const greenLight = document.getElementById('greenLight');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const statusText = document.getElementById('statusText');

// 变量定义
let trafficInterval = null;
let currentColorIndex = 0;
const colors = ['red', 'yellow', 'green']; // 红→黄→绿顺序
const colorNames = {
    red: '红灯',
    yellow: '黄灯',
    green: '绿灯'
};

// 初始化红绿灯状态
function initializeLights() {
    // 初始所有灯都不亮
    redLight.classList.remove('active');
    yellowLight.classList.remove('active');
    greenLight.classList.remove('active');
    currentColorIndex = 0;
    updateStatus('停止');
}

// 更新状态显示
function updateStatus(text, isRunning = false) {
    statusText.textContent = text;
    statusText.className = isRunning ? 'running' : '';
}

// 点亮指定颜色的灯
function turnOnLight(color) {
    // 先关闭所有灯
    redLight.classList.remove('active');
    yellowLight.classList.remove('active');
    greenLight.classList.remove('active');
    
    // 点亮对应的灯
    switch(color) {
        case 'red':
            redLight.classList.add('active');
            break;
        case 'yellow':
            yellowLight.classList.add('active');
            break;
        case 'green':
            greenLight.classList.add('active');
            break;
    }
    
    // 更新状态显示
    updateStatus(`${colorNames[color]}亮起中...`, true);
    console.log(`当前亮灯: ${colorNames[color]}`);
}

// 开始红绿灯自动变换
function startTrafficLight() {
    // 如果已经在运行，先停止
    if (trafficInterval) {
        clearInterval(trafficInterval);
    }
    
    // 从红灯开始
    currentColorIndex = 0;
    turnOnLight(colors[currentColorIndex]);
    
    // 设置定时器，每2秒切换一次颜色
    trafficInterval = setInterval(() => {
        // 移动到下一个颜色
        currentColorIndex = (currentColorIndex + 1) % colors.length;
        
        // 点亮新颜色的灯
        turnOnLight(colors[currentColorIndex]);
        
        console.log(`时间: ${new Date().toLocaleTimeString()}, 颜色: ${colorNames[colors[currentColorIndex]]}`);
    }, 2000); // 2000毫秒 = 2秒
    
    // 更新按钮状态
    startBtn.disabled = true;
    stopBtn.disabled = false;
    startBtn.style.opacity = '0.6';
    stopBtn.style.opacity = '1';
    
    console.log('红绿灯已启动，每2秒变换一次颜色（红→黄→绿）');
}

// 停止红绿灯
function stopTrafficLight() {
    if (trafficInterval) {
        clearInterval(trafficInterval);
        trafficInterval = null;
        
        // 关闭所有灯
        redLight.classList.remove('active');
        yellowLight.classList.remove('active');
        greenLight.classList.remove('active');
        
        // 更新按钮状态
        startBtn.disabled = false;
        stopBtn.disabled = true;
        startBtn.style.opacity = '1';
        stopBtn.style.opacity = '0.6';
        
        updateStatus('停止');
        console.log('红绿灯已停止');
    }
}

// 事件监听
startBtn.addEventListener('click', startTrafficLight);
stopBtn.addEventListener('click', stopTrafficLight);

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeLights();
    stopBtn.disabled = true;
    stopBtn.style.opacity = '0.6';
    
    // 添加键盘快捷键支持
    document.addEventListener('keydown', function(event) {
        if (event.key === ' ' || event.key === 'Enter') {
            if (!trafficInterval) {
                startTrafficLight();
            }
        }
        if (event.key === 'Escape') {
            if (trafficInterval) {
                stopTrafficLight();
            }
        }
    });
    
    console.log('红绿灯系统已加载完成');
    console.log('按空格键或Enter键开始，按Escape键停止');
});