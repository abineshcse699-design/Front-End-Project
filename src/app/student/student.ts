import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class StudentComponent {
  studentName = '';
  students: string[] = [];

  addStudent() {
    const name = this.studentName.trim();
    if (name) {
      this.students.push(name);
      this.studentName = '';
    }
  }

  deleteStudent(index: number) {
    this.students.splice(index, 1);
  }
}
