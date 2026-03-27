let students = [
    { id: 'SV001', name: 'Lê Văn A', email: 'lva@gmail.com', score: 8 },
    { id: 'SV002', name: 'Lê Văn B', email: 'lvb@gmail.com', score: 4 },
];

const btnAdd = document.getElementById('btnAdd');
const listTable = document.getElementById('listStudent');

function renderStudents() {
    const tbody = document.getElementById('listStudent');
    tbody.innerHTML = "";
    students.forEach((student, index) => {
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.score}</td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}


function addStudent() {
    const id = document.getElementById('studentId').value.trim();
    const name = document.getElementById('studentName').value.trim();
    const email = document.getElementById('studentEmail').value.trim();
    const score = document.getElementById('studentScore').value.trim();
    if (id === "") {
        alert("Mã sinh viên không được để trống");
        return;
    }
    if (name === "") {
        alert("Tên sinh viên không được để trống");
        return;
    }
    if (email === "") {
        alert("Email không được để trống");
        return;
    }
    if (score === "") {
        alert("Điểm không được để trống");
        return;
    }
    const newStudent = {
        id: id,
        name: name,
        email: email,
        score: parseFloat(score)
    };
    students.push(newStudent);
    document.getElementById('studentId').value = "";
    document.getElementById('studentName').value = "";
    document.getElementById('studentEmail').value = "";
    document.getElementById('studentScore').value = "";
    renderStudents();
}
btnAdd.addEventListener('click', addStudent);
renderStudents();