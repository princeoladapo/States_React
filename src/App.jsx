import './App.css'
import React from 'react'
import Palmer from '../public/palmer.jpg'

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Cole Palmer",
        bio: "I am a the coldest player in the world, that is why I am called Cold Palmer.",
        imgSrc: <Palmer />,
        profession: "Footballer"
      },
      show: false,
      timeElapsed: 0
    };
    this.toggleShow = this.toggleShow.bind(this);
  }

  toggleShow() {
    this.setState(prevState => ({ show: !prevState.show }));
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState(prevState => ({ timeElapsed: prevState.timeElapsed + 1 }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    const { person, show, timeElapsed } = this.state;
    return (
      <div>
        <button onClick={this.toggleShow} style={{ backgroundColor: 'purple', padding: '10px', borderRadius: '5px', borderStyle: 'none' }}>
          {show ? "Hide Profile" : "Show Profile"}
        </button>
        {show && (
            <div className="profile" style={{ textAlign: 'center' }}>
              <img src={Palmer} alt="" style={{ width: '20%' }} />
              <h2><strong>Name: </strong>{person.fullName}</h2>
              <p><strong>Bio: </strong>{person.bio}</p>
              <p><strong>Profession: </strong>{person.profession}</p>
            </div>
        )}
        <p style={{ textAlign: 'center' }}>Time since mounted: {timeElapsed} seconds</p>
      </div>
    );
  }
}

export default App
