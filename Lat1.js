const user = {
    nama: 'budi',
    Sayhi: function(){
        console.log(`Hallo, nama saya ${this.nama}`); // Menggunakan template literal dengan backticks
        
        // Solusi 1: Menggunakan arrow function (direkomendasikan)
        setTimeout(() => {
            console.log(`Setelah 1 detik, nama saya ${this.nama}`);
        }, 1000);
        
        /* Solusi alternatif lainnya:
        
        // Solusi 2: Menyimpan reference 'this' dalam variabel
        const self = this;
        setTimeout(function(){
            console.log(`Setelah 1 detik, nama saya ${self.nama}`);
        }, 1000);
        
        // Solusi 3: Menggunakan bind()
        setTimeout(function(){
            console.log(`Setelah 1 detik, nama saya ${this.nama}`);
        }.bind(this), 1000);
        
        */
    }
};

user.Sayhi();