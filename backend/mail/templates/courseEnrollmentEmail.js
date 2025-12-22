exports.courseEnrollmentEmail = (courseName, name) => {
    return `<!DOCTYPE html>
    <html>
    
    <head>
        <meta charset="UTF-8">
        <title>Xác nhận đăng ký khóa học</title>
        <style>
            body {
                background-color: #ffffff;
                font-family: Arial, sans-serif;
                font-size: 16px;
                line-height: 1.4;
                color: #333333;
                margin: 0;
                padding: 0;
            }
    
    
            .container {
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                text-align: center;
            }
    
            .logo {
                max-width: 200px;
                margin-bottom: 20px;
            }
    
            .message {
                font-size: 18px;
                font-weight: bold;
                margin-bottom: 20px;
            }
    
            .body {
                font-size: 16px;
                margin-bottom: 20px;
            }
    
            .cta {
                display: inline-block;
                padding: 10px 20px;
                background-color: #FFD60A;
                color: #000000;
                text-decoration: none;
                border-radius: 5px;
                font-size: 16px;
                font-weight: bold;
                margin-top: 20px;
            }
    
            .support {
                font-size: 14px;
                color: #999999;
                margin-top: 20px;
            }
    
            .highlight {
                font-weight: bold;
            }
        </style>
    
    </head>
    
    <body>
        <div class="container">
            <a href=""><img class="logo" src="https://i.ibb.co/7Xyj3PC/logo.png"
                    alt="StudyNotion Logo"></a>
            <div class="message">Xác nhận đăng ký khóa học</div>
            <div class="body">
                <p>Dear ${name},</p>
                <p>Bạn đã đăng ký khóa học <span class="highlight">"${courseName}"</span>. Chúng tôi rất vui được có bạn trong khóa học!</p>
                <p>Vui lòng đăng nhập vào bảng điều khiển học tập của bạn để truy cập tài liệu khóa học và bắt đầu hành trình học tập của bạn.
                </p>
                <a class="cta" href="https://study-notion-mern-stack.netlify.app/dashboard/enrolled-courses">Go to Dashboard</a>
            </div>
            <div class="support">Nếu bạn có bất kỳ câu hỏi nào hoặc cần trợ giúp, vui lòng liên hệ với chúng tôi tại 
            <a href="mailto:hoangvanphong579@gmail.com">hoangvanphong579@gmail.com</a>. Chúng tôi ở đây để hỗ trợ!</div>
        </div>
    </body>
    
    </html>`;
  };