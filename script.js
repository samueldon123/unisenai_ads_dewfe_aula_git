            function MostrarOcultar() {
                const senha = document.getElementById('senha');
                if (senha.type === "password") {
                    senha.type = "text";
                } else {
                    senha.type = "password";
                }
            }
            function validarSenha(){
                const senha = document.getElementById('senha');
                const erro = document.getElementById('senhaErro');
                if (!senha) return;
                if (senha.value.length < 8) {
                    senha.classList.add('invalid');
                    erro.style.display = 'block';
                } else {
                    senha.classList.remove('invalid');
                    erro.style.display = 'none';
                }
            }
            document.addEventListener('DOMContentLoaded', function(){
                const senha = document.getElementById('senha');
                if (senha) {
                    senha.addEventListener('input', validarSenha);
                    validarSenha();
                }
            });