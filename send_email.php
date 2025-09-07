<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = filter_var(trim($_POST["name"]), FILTER_SANITIZE_STRING);
    $email = filter_var(trim($_POST["email"]), FILTER_SANITIZE_EMAIL);
    $message = filter_var(trim($_POST["message"]), FILTER_SANITIZE_STRING);

    if (empty($name) || empty($message) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(["success" => false, "message" => "Datos inválidos."]);
        exit;
    }

    // IMPORTANTE: Reemplaza esta dirección con tu correo electrónico.
    $recipient = "francoparedes1992@gmail.com";

    $subject = "Nuevo mensaje de contacto de $name";
    $email_content = "Nombre: $name\n";
    $email_content .= "Email: $email\n\n";
    $email_content .= "Mensaje:\n$message\n";

    $email_headers = "From: $name <$email>";

    if (mail($recipient, $subject, $email_content, $email_headers)) {
        http_response_code(200);
        echo json_encode(["success" => true, "message" => "Mensaje enviado."]);
    } else {
        http_response_code(500);
        echo json_encode(["success" => false, "message" => "Error al enviar el mensaje."]);
    }

} else {
    http_response_code(403);
    echo json_encode(["success" => false, "message" => "Método no permitido."]);
}
?>