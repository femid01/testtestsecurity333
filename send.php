<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Получаем данные из формы
    $name = strip_tags(trim($_POST["name"]));
    $name = str_replace(array("\r","\n"), array(" "," "), $name);
    $email = filter_var(trim($_POST["email"]), FILTER_SANITIZE_EMAIL);
    $phone = trim($_POST["phone"]);
    $service = trim($_POST["service"]);
    $message = trim($_POST["message"]);
    
    // Проверка данных
    if (empty($name) || empty($message) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo "error";
        exit;
    }
    
    // Настройки почты
    $to = "femidstudio01@gmail.com"; // Замените на ваш email
    $subject = "Новое сообщение с сайта CyberGuard";
    
    // Содержимое письма
    $email_content = "Имя: $name\n";
    $email_content .= "Email: $email\n";
    $email_content .= "Телефон: $phone\n";
    $email_content .= "Услуга: $service\n";
    $email_content .= "Сообщение:\n$message\n";
    
    // Заголовки
    $headers = "From: $name <$email>\r\n";
    $headers .= "Reply-To: $email\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion();
    
    // Отправка письма
    if (mail($to, $subject, $email_content, $headers)) {
        http_response_code(200);
        echo "success";
    } else {
        http_response_code(500);
        echo "error";
    }
    
} else {
    http_response_code(403);
    echo "error";
}
?>