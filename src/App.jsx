import React, { Component } from 'react';
import './App.css';

class App extends Component {
    constructor() {
        super();
        this.state = {data: {
            name: "Teja Phanideep",
            role: "Full Stack Developer",
            bio: "A passionate developer and loves to create web applications and explore new technologies. Software Architecture and minimalist.",
            status: [{label:"Posts", value:"85"},
                    {label:"Followers", value:"2.2K"},
                    {label:"Following", value:"500"}]
        }};
    }
    render() {
        const {data} = this.state; // Example of destructuring state--> Temporary Variable
        const BASEURL = import.meta.env.BASE_URL;
        return (
            <div className='app'>
                <div className='profile'>
                    <img src={BASEURL+"img.jpeg"} alt=''/>
                    <div className='info'>
                        <legend className='name'>{data.name}</legend>
                        <legend className='role'>{data.role}</legend>
                        <legend className='bio'>{data.bio}</legend>
                        <button className='follow'>Follow</button>
                        <button className='message'>Message</button>
                    </div>
                </div>
                <div className='status'>
                    {data.status.map((d)=>(
                        <div className='info'>
                            <legend className='value'>{d.value}</legend>
                            <legend className='label'>{d.label.toUpperCase()}</legend>
                        </div>
                    ))}
                </div>
            </div>
        );
    }
}

export default App;
