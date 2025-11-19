import express from 'express';
const app = express();
app.use(express.json());

let dataBuku = [
    {id: 1, nama_buku: 'Belajar express 1', isbn: '123456789', peminjam: [] },
    {id: 2, nama_buku: 'Belajar express 2', isbn: '987654321', peminjam: [] },
    {id: 3, nama_buku: 'Belajar express 3', isbn: '456789123', peminjam: [] }
];

let dataUser = [
    {id: 1, nama: 'Affan', role: 'admin'},
    {id: 2, nama: 'Kaz', role: 'student', meminjam: []},
    {id: 3, nama: 'Abdul', role: 'student', meminjam: []}
];

let dataLogin = [];

// Method GET untuk user
app.get('/user', function(req, res){
    try {
        return res.status(200).json({
            msg: "Success to get data user!",
            data: dataUser
        });
    } catch (error) {
        return res.status(500).json({
            msg: "Failed to get data user!",
            error: error.message
        });
    }
});

// method GET untuk user by ID
app.get('/user/:id', function(req, res){
    try {
        const userId = parseInt(req.params.id);
        const user = dataUser.findIndex(u => u.id === userId);

        if(!user === - 1){
            return res.status(404).json({
                msg: "User not found!",
                data: user
            });
        }

        const getUser = dataUser[user];
        return res.status(200).json({
            msg: "Success to get user by ID!",
            data: getUser
        });
    } catch (error) {
        return res.status(500).json({
            msg: "Failed to get user by ID!",
            error: error.message
        });
    }
});

// method get untuk dataLogin
app.get('/users/login', function(req, res){
    try {
        return res.status(200).json({
            msg: "Success to get data login!",
            data: dataLogin
        });
    } catch (error) {
        return res.status(500).json({
            msg: "Failed to get data login!",
            error: error.message
        });
    }
});

// method get untuk lihat data pinjam user hanya student
app.get('/user/data/borrow', function(req, res){
    try {
        const data = dataUser.filter(u => u.role === 'student');
        res.status(200).json({msg: "Success to get data borrow!", data: data});

    } catch (error) {
        res.status(500).json({msg: "Error", error: error.message});
    }
});

// Method GET untuk buku
app.get('/books', function(req, res){
    try {
        const roleAdmin = dataLogin.map(a => a.role);
        const roleStudent = dataLogin.map(s => s.role);

        if(roleAdmin.toString() === 'admin' || roleStudent.toString() === 'student'){
            return res.status(200).json({
                msg: "Success to get data books!",
                data: dataBuku
            });
        } else {
            return res.status(403).json({
                msg: "Access denied! You must login first."
            });
        }
    } catch (error) {
        return res.status(500).json({
            msg: "Failed to get data books!",
            error: error.message
        });
    }
});

// method GET untuk buku by ID 
app.get('/books/:id', function(req, res){
    try {
        const idBuku = parseInt(req.params.id);
        const roleAdmin = dataLogin.map(a => a.role);
        const roleStudent = dataLogin.map(s => s.role);

        if(roleAdmin.toString() === 'admin' || roleStudent.toString() === 'student'){
            const buku = dataBuku.findIndex(b => b.id === idBuku);

            if(!buku === - 1){
                return res.status(404).json({
                    msg: "Book not found!",
                    data: buku
                });
            }

            const getBuku = dataBuku[buku];
            return res.status(200).json({
                msg: "Success to get book by ID!",
                data: getBuku
            });
        } else {
            return res.status(403).json({
                msg: "Access denied! You must login first."
            });
        }

    } catch (error) {
        return res.status(500).json({
            msg: "Failed to get book by ID!",
            error: error.message
        });
    }
});

// method POST untuk tambah buku hanya admin
app.post('/books', (req, res) => {
    try {
        const {nama_buku, isbn} = req.body;
        const roleAdmin = dataLogin.map(a => a.role);

        if(roleAdmin.toString() === 'admin'){
            const bukuBaru = {
                id: dataBuku.length + 1,
                nama_buku: nama_buku,
                isbn: isbn,
                peminjam: []
            }
            dataBuku.push(bukuBaru);
            return res.status(201).json({msg: "Book added", data: dataBuku});
        } else {
            return res.status(403).json({
                msg: "Access denied! You must be an admin to add books."
            });
        }
    } catch (error) {
        return res.status(500).json({msg: "Error", error: error.message});
    }
});

// method post untuk tambah user
app.post('/user', (req, res) => {
    try {
        const {nama, role} = req.body;

        dataUser.push({
            id: dataUser.length + 1,
            nama: nama,
            role: role
        });
        return res.status(201).json({
            msg: "User added",
            data: dataUser
        });
    } catch (error) {
        return res.status(500).json({
            msg: "Failed to add user!",
            error: error.message
        });
    }
})

// method post untuk login 
app.post('/users/login', (req, res) => {
    try {
        const {role} = req.body;
        const userLogin = {
            id: dataLogin.length + 1,
            role: role
        }

        dataLogin.push(userLogin);
        return res.status(200).json({
            msg: "Login success",
            data: userLogin
        })
    } catch (error) {
        return res.status(500).json({msg: "Login failed!", error: error.message});
    }
});


// method put untuk update buku hanya admin
app.put('/books/:id', (req, res) => {
    try {
        const {nama_buku, isbn} = req.body;
        const bukuId = parseInt(req.params.id);
        const roleAdmin = dataLogin.map(a => a.role);

        if(roleAdmin.toString() === 'admin'){
            const bukuIndex = dataBuku.findIndex(b => b.id === bukuId);

            const updatedBuku = {
                id: bukuId,
                nama_buku: nama_buku,
                isbn: isbn,
                peminjam: dataBuku[bukuIndex].peminjam
            };

            if(bukuIndex === -1){
                return res.status(404).json({
                    msg: "Book not found!"
                });
            }
            dataBuku[bukuIndex] = updatedBuku;
            return res.status(200).json({msg: "Book updated", data: dataBuku});
        } else {
            return res.status(403).json({
                msg: "Access denied! You must be an admin to update books."
            });
        }

    } catch (error) {
        return res.status(500).json({msg: "Error", error: error.message});
    }
});

// untuk pinjam buku, hanya student
app.put('/user/:id', (req, res) => {
    try {
        const userId = parseInt(req.params.id);
        const { nama_buku } = req.body;

        const userIndex = dataUser.findIndex(u => u.id === userId);
        if (userIndex === -1) {
            return res.status(404).json({ msg: "User not found!" });
        }

        const user = dataUser[userIndex];

        if (user.role !== "student") {
            return res.status(403).json({
                msg: "Access denied! Only students can borrow books."
            });
        }
        const bookIndex = dataBuku.findIndex(b => 
            b.nama_buku.toLowerCase() === nama_buku.toLowerCase()
        );

        if (bookIndex === -1) {
            return res.status(404).json({ msg: "Book not found!" });
        }

        const buku = dataBuku[bookIndex];

        const sudahPinjam = buku.peminjam.find(p => p.id === userId);
        if (sudahPinjam) {
            return res.status(400).json({
                msg: "You already borrowed this book!"
            });
        }

        buku.peminjam.push({
            id: userId,
            nama: user.nama
        });

        if (!user.meminjam) user.meminjam = [];
        user.meminjam.push({
            id: buku.id,
            nama_buku: buku.nama_buku
        });

        return res.status(200).json({
            msg: "Borrow success!",
            user: user,
            buku: buku
        });

    } catch (error) {
        return res.status(500).json({
            msg: "Error!",
            error: error.message
        });
    }
});

// put untuk mengganti data login
app.put('/users/login/:id', (req, res) => {
    try {
        const {role} = req.body;
        const {id} = req.params;    
        let index = id - 1;
        dataLogin[index] = {
            id: parseInt(id),
            role: role
        };
        return res.status(200).json({msg: "Login data updated", data: dataLogin});
    } catch (error) {
        return res.status(500).json({msg: "Error", error: error.message});
    }
});



// method delete untuk hapus buku hanya admin
app.delete('/books/:id', (req, res)  => {
    try {
        const bukuId = parseInt(req.params.id);
        const roleAdmin = dataLogin.map(a => a.role);   

        if (roleAdmin.toString() === 'admin') {

            const bukuIndex = dataBuku.findIndex(b => b.id === bukuId);
            
            if (bukuIndex === -1) {
                return res.status(404).json({
                    msg: "Book not found!"
                });
            } 
            dataUser = dataUser.map(user => {
                if (!user.meminjam) return user;

                user.meminjam = user.meminjam.filter(b => b.id !== bukuId);

                return user;
            });

            dataBuku.splice(bukuIndex, 1);

            return res.status(200).json({
                msg: "Book deleted + borrow record removed from users",
                dataUser,
                dataBuku
            });

        } else {
            return res.status(403).json({
                msg: "Access denied! You must be an admin to delete books."
            });
        }

    } catch (error) {
        return res.status(500).json({msg: "Error", error: error.message});
    }
});


// method delete untuk user
app.delete('/user/:id', (req, res) => {
    try {
        const {id} = req.params;
        let index = id - 1;
        dataUser.splice(index, 1);
        return res.status(200).json({msg: "User deleted", data: dataUser});
    } catch (error) {
        return res.status(500).json({msg: "Error", error: error.message});
    }
});

app.listen(8000, () => console.log('Server running on http://localhost:8000'));