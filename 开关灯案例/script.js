// 等待页面加载完成
window.onload = function() {
    
    // 1. 获取HTML元素
    const lightImg = document.getElementById('light');      // 灯泡图片
    const toggleBtn = document.getElementById('toggleBtn'); // 开关按钮
    const resetBtn = document.getElementById('resetBtn');   // 重置按钮
    const statusText = document.getElementById('statusText'); // 状态文字
    const body = document.body;                            // 页面背景
    
    // 2. 设置初始状态
    let isLightOn = false;  // false=关灯, true=开灯
    
    // 3. 开灯函数
    function turnOnLight() {
        console.log('开灯');
        
        // 切换为开灯图片（使用你的作业文件名）
        lightImg.src = 'pic_bulbon.gif';
        lightImg.alt = '开灯状态';
        
        // 更新按钮文字
        toggleBtn.textContent = '关灯';
        
        // 更新状态显示
        statusText.textContent = '开灯';
        statusText.style.color = '#4CAF50';
        
        // 改变页面背景色（模拟房间变亮）
        body.classList.add('light-on');
        
        // 更新状态
        isLightOn = true;
    }
    
    // 4. 关灯函数
    function turnOffLight() {
        console.log('关灯');
        
        // 切换为关灯图片（使用你的作业文件名）
        lightImg.src = 'pic_bulboff.gif';
        lightImg.alt = '关灯状态';
        
        // 更新按钮文字
        toggleBtn.textContent = '开灯';
        
        // 更新状态显示
        statusText.textContent = '关灯';
        statusText.style.color = '#f44336';
        
        // 恢复页面背景色
        body.classList.remove('light-on');
        
        // 更新状态
        isLightOn = false;
    }
    
    // 5. 切换灯泡状态（开关灯）
    function toggleLight() {
        if (isLightOn) {
            // 如果现在是开灯状态，就关灯
            turnOffLight();
        } else {
            // 如果现在是关灯状态，就开灯
            turnOnLight();
        }
    }
    
    // 6. 重置函数
    function resetLight() {
        console.log('重置');
        // 强制回到关灯状态
        isLightOn = false;  // 先设置状态
        turnOffLight();     // 再执行关灯操作
    }
    
    // 7. 绑定事件监听器
    
    // 点击开关按钮
    toggleBtn.addEventListener('click', toggleLight);
    
    // 点击重置按钮
    resetBtn.addEventListener('click', resetLight);
    
    // 点击灯泡图片
    lightImg.addEventListener('click', toggleLight);
    
    // 键盘控制：空格键开关灯
    document.addEventListener('keydown', function(event) {
        if (event.code === 'Space') {
            toggleLight();
        }
    });
    
    // 8. 初始化设置（确保开始是关灯状态）
    function initialize() {
        console.log('初始化：确保灯泡是关闭状态');
        
        // 确保使用正确的初始图片
        lightImg.src = 'pic_bulboff.gif';
        lightImg.alt = '关灯状态';
        
        // 确保按钮文字正确
        toggleBtn.textContent = '开灯';
        
        // 确保状态显示正确
        statusText.textContent = '关灯';
        statusText.style.color = '#f44336';
        
        // 确保背景正确
        body.classList.remove('light-on');
        
        // 确保状态变量正确
        isLightOn = false;
    }
    
    // 9. 执行初始化
    initialize();
    
    // 10. 控制台提示
    console.log('开关灯程序已启动！');
    console.log('可用操作：');
    console.log('1. 点击"开灯/关灯"按钮');
    console.log('2. 点击"重置"按钮');
    console.log('3. 点击灯泡图片');
    console.log('4. 按空格键');
};