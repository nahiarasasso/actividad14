
        let qrInstance = null;

        // Función para mostrar alertas
        function showAlert(message, type) {
            const alertDiv = document.getElementById('alert');
            alertDiv.textContent = message;
            alertDiv.className = `alert ${type}`;
            alertDiv.style.display = 'block';
            
            setTimeout(() => {
                alertDiv.style.display = 'none';
            }, 3500);
        }

        // Valida si la URL es correcta
        function isValidURL(string) {
            try {
                new URL(string);
                return true;
            } catch (_) {
                return false;
            }
        }

        // Genera el QR con los datos ingresados
        function generateQR() {
            const link = document.getElementById('link').value.trim();
            const color = document.getElementById('color').value;
            const size = parseInt(document.getElementById('size').value);

            // Validaciones
            if (!link) {
                showAlert('⚠️ Por favor, ingresá una URL válida para continuar.', 'error');
                return;
            }

            if (!isValidURL(link)) {
                showAlert('⚠️ La URL debe comenzar con http:// o https://', 'error');
                return;
            }

            // Limpia el QR previo (si existe)
            document.getElementById('qrcode').innerHTML = "";

            try {
                // Crea un nuevo QR con configuración avanzada
                qrInstance = new QRCode(document.getElementById('qrcode'), {
                    text: link,
                    width: size,
                    height: size,
                    colorDark: color,
                    colorLight: "#ffffff",
                    correctLevel: QRCode.CorrectLevel.H // Alta corrección de errores
                });

                // Habilita el botón de descarga
                document.getElementById('downloadBtn').disabled = false;
                showAlert('✨ ¡Tu código QR se generó perfectamente!', 'success');

            } catch (error) {
                showAlert('❌ Ocurrió un error. Por favor, intentá nuevamente.', 'error');
                console.error('Error:', error);
            }
        }

        // Descarga el QR como imagen PNG
        function downloadQR() {
            const img = document.querySelector('#qrcode img') || document.querySelector('#qrcode canvas');
            
            if (!img) {
                showAlert('⚠️ Primero generá tu código QR 💕', 'error');
                return;
            }

            // Determina el tipo de elemento y obtiene la data URL
            let dataUrl;
            if (img.tagName.toLowerCase() === 'canvas') {
                dataUrl = img.toDataURL("image/png");
            } else {
                dataUrl = img.src;
            }

            // Crea un link temporal para descargar
            const link = document.createElement('a');
            const timestamp = new Date().getTime();
            link.href = dataUrl;
            link.download = `mi_codigo_qr_${timestamp}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            showAlert('✨ ¡QR descargado con éxito!', 'success');
        }

        // Permite generar con Enter
        document.getElementById('link').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                generateQR();
            }
        });

        // Limpia el estado cuando se cambia la URL
        document.getElementById('link').addEventListener('input', function() {
            document.getElementById('downloadBtn').disabled = true;
        });
    