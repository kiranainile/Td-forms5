import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
[x: string]: any;


  /// EMployee leave application

  title = 'Employee-leave1';

  @ViewChild('EmpForm') EmpForm!: NgForm;
  ToValue!: string;
  FromValue!: string;
  Experience: any;

  onempsubmit() {
    if (this.EmpForm.invalid) {
      this.EmpForm.control.markAllAsTouched();
      return;
    }

    console.log(this.EmpForm);
    this.EmpForm.resetForm();
  }

  ////////////job aapplication///



  submitted = false;

  skills = {
    HTML: false,
    CSS: false,
    JAVASCRIPT: false,
    ANGULAR: false
  };

  @ViewChild('JobForm') JobForm!: NgForm;

  isSkillSelect(): boolean {
    return Object.values(this.skills).some(s => s);
  }

  onjobsubmit() {
    this.submitted = true;

    if (this.JobForm.invalid || !this.isSkillSelect()) {
      this.JobForm.control.markAllAsTouched();
      return;
    }

    console.log(this.JobForm.value);
    this.JobForm.resetForm();
    this.submitted = false;
  }

  ////loan application///

  @ViewChild('LoanForm') LoanForm!: NgForm;

  onloansubmit() {
    if (this.LoanForm.invalid) {
      this.LoanForm.control.markAllAsTouched();
      return;
    }

    console.log(this.LoanForm.value);
    this.LoanForm.resetForm();
  }

  ///// student application///



  studentObj = {
  fullName:"kiran ainile",
  email: "kiran@gmail.com",
  mobileNumber: "9637432085",
  gender: "Female",
  course: "bca",
  address: "Udgir, Maharashtra",
  termsAccepted: true
};
   @ViewChild('StudentForm') StudentForm !: NgForm

  onsubmit(){
  if(this.StudentForm.invalid){
    return this.StudentForm.control.markAllAsTouched()
  }
  console.log(this.StudentForm.value);
  this.StudentForm.reset()
  
}

/// product review application///

   @ViewChild('reviewForm') reviewForm !: NgForm
  onSubmit(){
    if(this.reviewForm.invalid){
      return this.reviewForm.control.markAllAsTouched()
    }
    console.log(this.reviewForm.value);
    this.reviewForm.reset()
    

  }
  
}