<?php

function returnJson($response, $status_code)
{
    http_response_code($status_code);
    echo json_encode($response);
    exit;
}
