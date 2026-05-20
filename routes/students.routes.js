const express = require('express');
const router = express.Router();

let students = [
  { id: 1, name: 'Іван Петренко', group: 'ІС-31' },
  { id: 2, name: 'Олена Коваленко', group: 'ІС-32' },
  { id: 3, name: 'Максим Шевченко', group: 'ІС-33' }
];

let nextId = 4;

function findStudentById(id) {
  return students.find((student) => student.id === Number(id));
}

router.get('/', (req, res) => {
  res.status(200).json({ count: students.length, data: students });
});

router.get('/:id', (req, res) => {
  const student = findStudentById(req.params.id);
  if (!student) return res.status(404).json({ message: 'Студента не знайдено' });
  res.status(200).json(student);
});

router.post('/', (req, res) => {
  const { name, group } = req.body;
  if (!name || !group) {
    return res.status(400).json({ message: 'Поля name та group є обов’язковими' });
  }
  const newStudent = { id: nextId++, name, group };
  students.push(newStudent);
  res.status(201).json({ message: 'Студента додано', data: newStudent });
});

router.put('/:id', (req, res) => {
  const student = findStudentById(req.params.id);
  if (!student) return res.status(404).json({ message: 'Студента не знайдено' });
  const { name, group } = req.body;
  if (!name && !group) {
    return res.status(400).json({ message: 'Потрібно передати хоча б одне поле: name або group' });
  }
  if (name) student.name = name;
  if (group) student.group = group;
  res.status(200).json({ message: 'Дані студента оновлено', data: student });
});

router.delete('/:id', (req, res) => {
  const student = findStudentById(req.params.id);
  if (!student) return res.status(404).json({ message: 'Студента не знайдено' });
  students = students.filter((item) => item.id !== Number(req.params.id));
  res.status(200).json({ message: 'Студента видалено', data: student });
});

module.exports = router;
