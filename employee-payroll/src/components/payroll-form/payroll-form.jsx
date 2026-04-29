import React, { Component } from 'react';
import './payroll-form.scss';

// Import profile images (download and place in assets folder)
import profile1 from '../../assets/profile-images/Ellipse -3.png';
import profile2 from '../../assets/profile-images/Ellipse 1.png';
import profile3 from '../../assets/profile-images/Ellipse -8.png';
import profile4 from '../../assets/profile-images/Ellipse -7.png';

class PayrollForm extends Component {

  formValue = {
    name: '',
    profileUrl: '',
    gender: '',
    allDepartment: ['HR', 'Sales', 'Finance', 'Engineer', 'Others'],
    department: [],
    salary: '',
    day: '1',
    month: 'January',
    year: '2020',
    notes: '',
    isUpdate: false,
    error: {
      name: '',
      profileUrl: '',
      gender: '',
      department: '',
      salary: '',
      startDate: '',
    }
  }

  constructor(props) {
    super(props);
    this.state = { ...this.formValue };
  }

  changeValue = (event) => {
    const { name, value } = event.target;
    this.setState({ [name]: value });
  }

  onCheckChange = (item) => {
    let dept = [...this.state.department];
    if (dept.includes(item)) {
      dept = dept.filter(d => d !== item);
    } else {
      dept.push(item);
    }
    this.setState({ department: dept });
  }

  getChecked = (item) => {
    return this.state.department.includes(item);
  }

  reset = () => {
    this.setState({ ...this.formValue, department: [], error: { ...this.formValue.error } });
  }

  save = async (event) => {
    event.preventDefault();
    console.log("save");
    console.log("Form Values:", this.state);
  }

  render() {
    return (
      <div className="payroll-main">
        <div className="content">
          <form className="form" action="#" onSubmit={this.save}>
            <div className="form-head">Employee Payroll form</div>

            {/* Name */}
            <div className="row">
              <label className="label text" htmlFor="name">Name</label>
              <input className="input" type="text" id="name" name="name"
                value={this.state.name} onChange={this.changeValue}
                placeholder="Your name.." />
            </div>
            <div className="error">{this.state.error.name}</div>

            {/* Profile Image */}
            <div className="row">
              <label className="label text" htmlFor="profileUrl">Profile image</label>
              <div className="profile-radio-button">
                <label>
                  <input type="radio" name="profileUrl"
                    checked={this.state.profileUrl === '../../assets/profile-images/Ellipse -3.png'}
                    value="../../assets/profile-images/Ellipse -3.png"
                    onChange={this.changeValue} />
                  <img className="profile" src={profile1} alt="profile 1" />
                </label>
                <label>
                  <input type="radio" name="profileUrl"
                    checked={this.state.profileUrl === '../../assets/profile-images/Ellipse 1.png'}
                    value="../../assets/profile-images/Ellipse 1.png"
                    onChange={this.changeValue} />
                  <img className="profile" src={profile2} alt="profile 2" />
                </label>
                <label>
                  <input type="radio" name="profileUrl"
                    checked={this.state.profileUrl === '../../assets/profile-images/Ellipse -8.png'}
                    value="../../assets/profile-images/Ellipse -8.png"
                    onChange={this.changeValue} />
                  <img className="profile" src={profile3} alt="profile 3" />
                </label>
                <label>
                  <input type="radio" name="profileUrl"
                    checked={this.state.profileUrl === '../../assets/profile-images/Ellipse -7.png'}
                    value="../../assets/profile-images/Ellipse -7.png"
                    onChange={this.changeValue} />
                  <img className="profile" src={profile4} alt="profile 4" />
                </label>
              </div>
            </div>
            <div className="error">{this.state.error.profileUrl}</div>

            {/* Gender */}
            <div className="row">
              <label className="label text" htmlFor="gender">Gender</label>
              <div>
                <input type="radio" id="male" onChange={this.changeValue} name="gender" value="male" />
                <label className="text" htmlFor="male">Male</label>
                <input type="radio" id="female" onChange={this.changeValue} name="gender" value="female" />
                <label className="text" htmlFor="female">Female</label>
              </div>
            </div>
            <div className="error">{this.state.error.gender}</div>

            {/* Department */}
            <div className="row">
              <label className="label text" htmlFor="department">Department</label>
              <div>
                {this.state.allDepartment.map(item => (
                  <span key={item}>
                    <input className="checkbox" type="checkbox"
                      onChange={() => this.onCheckChange(item)}
                      name={item}
                      defaultChecked={this.getChecked(item)}
                      value={item} />
                    <label className="text" htmlFor={item}>{item}</label>
                  </span>
                ))}
              </div>
            </div>
            <div className="error">{this.state.error.department}</div>

            {/* Salary */}
            <div className="row">
              <label className="label text" htmlFor="salary">Salary</label>
              <input className="input" type="number" onChange={this.changeValue}
                id="salary" value={this.state.salary} name="salary" placeholder="Salary" />
            </div>
            <div className="error">{this.state.error.salary}</div>

            {/* Start Date */}
            <div className="row">
              <label className="label text" htmlFor="startDate">Start Date</label>
              <div>
                <select onChange={this.changeValue} id="day" name="day">
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                </select>
                <select onChange={this.changeValue} id="month" name="month">
                  <option value="January">January</option>
                  <option value="February">February</option>
                  <option value="March">March</option>
                  <option value="April">April</option>
                  <option value="May">May</option>
                  <option value="June">June</option>
                  <option value="July">July</option>
                  <option value="August">August</option>
                  <option value="September">September</option>
                  <option value="October">October</option>
                  <option value="November">November</option>
                  <option value="December">December</option>
                </select>
                <select onChange={this.changeValue} id="year" name="year">
                  <option value="2020">2020</option>
                  <option value="2021">2021</option>
                  <option value="2022">2022</option>
                </select>
              </div>
            </div>
            <div className="error">{this.state.error.startDate}</div>

            {/* Notes */}
            <div className="row">
              <label className="label text" htmlFor="notes">Notes</label>
              <textarea onChange={this.changeValue} id="notes"
                value={this.state.notes} className="input" name="notes"
                placeholder="" style={{ height: '100%' }}></textarea>
            </div>

            {/* Buttons */}
            <div className="buttonParent">
              <a href="/" className="resetButton button cancelButton">Cancel</a>
              <div className="submit-reset">
                <button type="submit" className="button submitButton" id="submitButton">
                  {this.state.isUpdate ? 'Update' : 'Submit'}
                </button>
                <button type="button" onClick={this.reset} className="resetButton button">Reset</button>
              </div>
            </div>

          </form>
        </div>
      </div>
    );
  }
}

export default PayrollForm;