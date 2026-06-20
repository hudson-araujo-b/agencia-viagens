<?php

require './conexão.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    die('Método inválido para atualização. Use o formulário de edição.');
}

$nome  = trim($_POST['txtnome'] ?? '');
$email = trim($_POST['txtemail'] ?? '');

if ($nome === '' || $email === '') {
    die('Nome e e-mail são obrigatórios para o cadastro.');
}

$sql = 'INSERT INTO Usuario (Nome, Email) 
        VALUES (:nome, :email)';

$stmt = $cmd->prepare($sql);

$stmt->execute([
    ':nome'  => $nome,
    ':email' => $email
]);

header('Location: ../../index.html#promocoes');
exit;