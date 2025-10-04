import { Component, ViewChild, ElementRef, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { AngularEditorModule, AngularEditorConfig } from '@kolkov/angular-editor';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';


@Component({
  selector: 'app-root',
  imports: [CommonModule, ReactiveFormsModule, AngularEditorModule, HttpClientModule],

  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  blogForm: FormGroup;
  submittedHtml: string = '';
  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.blogForm = this.fb.group({
      blogText: [''],
    });
  }

  editorConfig: AngularEditorConfig = {
    editable: true,
    spellcheck: true,
    height: '300px',
    placeholder: 'Enter blog content...',
    uploadUrl: 'https://your-api.com/upload', // Replace with your backend
    uploadWithCredentials: false,
  };
  onFileChange(event: any): void {
    const file = event.target.files[0];
    this.blogForm.patchValue({ coverImage: file });
  }

  onSubmit(): void {
    this.submittedHtml = this.blogForm.value.blogText;
    console.log('Form submitted:', this.blogForm.value);
  }




}
