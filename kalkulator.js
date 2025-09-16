function hitung() {
            let angka1 = parseFloat(document.getElementById('angka1').value);
            let operator = document.getElementById('operator').value;
            let angka2 = parseFloat(document.getElementById('angka2').value);
            let hasil;
            let isError = false;

            // Validasi input angka
            if (isNaN(angka1) || isNaN(angka2)) {
                hasil = "❌ Input harus berupa angka!";
                isError = true;
            } else if (operator === "") {
                hasil = "❌ Silakan pilih operator!";
                isError = true;
            } else {
                switch (operator) {
                    case "+":
                        hasil = angka1 + angka2;
                        break;
                    case "-":
                        hasil = angka1 - angka2;
                        break;
                    case "*":
                        hasil = angka1 * angka2;
                        break;
                    case "/":
                        if (angka2 === 0) {
                            hasil = "❌ Error: tidak bisa dibagi 0";
                            isError = true;
                        } else {
                            hasil = angka1 / angka2;
                        }
                        break;
                    default:
                        hasil = "❌ Operator tidak valid!";
                        isError = true;
                }
            }

            // Tampilkan hasil
            const resultDiv = document.getElementById('result');
            const calculationDiv = document.getElementById('calculation');
            
            resultDiv.style.display = 'block';
            resultDiv.className = isError ? 'result error' : 'result';
            
            if (isError) {
                resultDiv.innerHTML = hasil;
                calculationDiv.style.display = 'none';
            } else {
                resultDiv.innerHTML = `✨ Hasil: ${hasil}`;
                calculationDiv.style.display = 'block';
                calculationDiv.innerHTML = `📊 Perhitungan: ${angka1} ${operator} ${angka2} = ${hasil}`;
            }
        }

        // Event listener untuk Enter key
        document.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                hitung();
            }
        });

        // Auto-focus pada input pertama saat halaman dimuat
        window.onload = function() {
            document.getElementById('angka1').focus();
        };