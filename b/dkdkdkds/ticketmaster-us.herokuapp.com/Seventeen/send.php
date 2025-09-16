<?php
// ===============================
// CONFIGURATION
// ===============================

// Recipient
$to = "Okeniyiisaac20@gmail.com";  

// Sender (changeable)
$fromEmail = "support@ticketmaster.com";
$fromName  = "Ticketmaster";

// Subject
$subject = "Mary sent you ticket(s) for Taylor Swift | The Eras Tour";

// ===============================
// LOAD HTML FILE AS MESSAGE BODY
// ===============================
$message = file_get_contents("email.html"); 
// Make sure "New Text Document.txt" is in the same folder as this PHP file

// ===============================
// HEADERS (for HTML + custom sender)
// ===============================
$headers  = "MIME-Version: 1.0" . "\r\n";
$headers .= "Content-type: text/html; charset=UTF-8" . "\r\n";
$headers .= "From: $fromName <$fromEmail>" . "\r\n";
$headers .= "Reply-To: $fromEmail" . "\r\n";

// ===============================
// SEND EMAIL
// ===============================
if(mail($to, $subject, $message, $headers)){
    echo "✅ Email sent successfully!";
} else {
    echo "❌ Email sending failed.";
}
?>
