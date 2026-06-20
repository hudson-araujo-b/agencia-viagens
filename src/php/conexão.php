<?php
$host   = 'localhost';
$dbname = 'Registros';
$user   = 'root';
$pass   = '12345678';

try {
    $cmd = new PDO(
        "mysql:host={$host};dbname={$dbname};charset=utf8mb4",
        $user,
        $pass,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,

            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,

            PDO::ATTR_EMULATE_PREPARES => false,
        ]
    );
    $cmd->exec("SET NAMES utf8mb4");
} catch (PDOException $e) {
    die('Erro de conexão: ' . $e->getMessage());
}