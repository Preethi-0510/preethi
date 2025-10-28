/*import React from 'react';
import ReactDOM from 'react-dom';
class Lifecycle1 extends React.Component
{
  constructor(){
    super();
    this.state={value:'Welcome to',name:'Pumo Tech'}
  }
  componentWillMount()
  {
    alert('Learn ReactJS Lifecycle in Pumo Tech');
  }
  render(){
    return <div>
        <h1>{this.state.value} {this.state.name}</h1>
        <br/>
        <button type="button" onClick={this.changevalue}>Change Value</button>
    </div>
      }
 changevalue = () =>
  {
    this.setState({value:"Get Update with"});
  }
componentDidMount()
  {
    setTimeout(() =>{
      this.setState({value:"Thank You"})},5000)
  }
  componentWillUpdate(){
        alert("Do you Want Update a New Value");
  }
  componentDidUpdate()
  {
    document.getElementById("root").innerHTML="NEW VALUE UPDATED SUCESSFULLY"+this.state.value;
  }
}

 export default Lifecycle1;*/
