import { useState } from 'react'
import { useRef } from 'react'
import './App.scss'

let buttColor = "rgb(82, 85, 85)";
let buttTextColor = "rgb(1, 31, 32)";

{/*Component that have some parameter to be changed with react*/}
function Div({id, text}) {
  return <div id={id}>{text}</div>
}

function Button({backgroundColor, text, handle, color}){
  const buttStyle = {
    backgroundColor: backgroundColor,
    color: color
  }
  return <button onClick={handle} style={buttStyle}>{text}</button>
}

{/*Main component*/}
function App() {
  
  const [description, setDescription] = useState('');
  const [bankState, setBankState] = useState(false);
  const [powerState, setPowerState] = useState(false);
  const textOfDescription = ['Heater 1', 'Heater 2', 'Heater 3', 'Heater 4', 'Clap',
    'Open-HH', "Kick-n'Hat", 'Kick', 'Closed-HH', 'Chord 1', 'Chord 2', 'Chord 3',
    'Shaker', "Open HH", 'Closed HH', 'Awesome house kick', 'Side Stick', 'Snare'
  ];

  const audioDrumRef = useRef(null);
  const audioDrum2Ref = useRef(null);
  const audioDrum3Ref = useRef(null);
  const audioDrum4Ref = useRef(null);
  const audioDrum5Ref = useRef(null);
  const audioDrum6Ref = useRef(null);
  const audioDrum7Ref = useRef(null);
  const audioDrum8Ref = useRef(null);
  const audioDrum9Ref = useRef(null);
  const audioPianoRef = useRef(null);
  const audioPiano2Ref = useRef(null);
  const audioPiano3Ref = useRef(null);
  const audioPiano4Ref = useRef(null);
  const audioPiano5Ref = useRef(null);
  const audioPiano6Ref = useRef(null);
  const audioPiano7Ref = useRef(null);
  const audioPiano8Ref = useRef(null);
  const audioPiano9Ref = useRef(null);


  const handleClick = (e) => {
    if(powerState == true && e.target.innerText == "Q" && bankState == false){
      setDescription(textOfDescription[0]);
      audioDrumRef.current.play();
    }else if (powerState == true && e.target.innerText == "W" && bankState == false){
      setDescription(textOfDescription[1]);
      audioDrum2Ref.current.play();
    }else if (powerState == true && e.target.innerText == "E" && bankState == false){
      setDescription(textOfDescription[2]);
      audioDrum3Ref.current.play();
    }else if (powerState == true && e.target.innerText == "A" && bankState == false){
      setDescription(textOfDescription[3]);
      audioDrum4Ref.current.play();
    }else if (powerState == true && e.target.innerText == "S" && bankState == false){
      setDescription(textOfDescription[4]);
      audioDrum5Ref.current.play();
    }else if (powerState == true && e.target.innerText == "D" && bankState == false){
      setDescription(textOfDescription[5]);
      audioDrum6Ref.current.play();
    }else if (powerState == true && e.target.innerText == "Z" && bankState == false){
      setDescription(textOfDescription[6]);
      audioDrum7Ref.current.play();
    }else if (powerState == true && e.target.innerText == "X" && bankState == false){
      setDescription(textOfDescription[7]);
      audioDrum8Ref.current.play();
    }else if (powerState == true && e.target.innerText == "C" && bankState == false){
      setDescription(textOfDescription[8]);
      audioDrum9Ref.current.play();
    }else if (powerState == true && e.target.innerText == "Q" && bankState == true){
      setDescription(textOfDescription[9]);
      audioPianoRef.current.play();
    }else if (powerState == true && e.target.innerText == "W" && bankState == true){
      setDescription(textOfDescription[10]);
      audioPiano2Ref.current.play();
    }else if (powerState == true && e.target.innerText == "E" && bankState == true){
      setDescription(textOfDescription[11]);
      audioPiano3Ref.current.play();
    }else if (powerState == true && e.target.innerText == "A" && bankState == true){
      setDescription(textOfDescription[12]);
      audioPiano4Ref.current.play();
    }else if (powerState == true &&e.target.innerText == "S" && bankState == true){
      setDescription(textOfDescription[13]);
      audioPiano5Ref.current.play();
    }else if (powerState && e.target.innerText == "D" && bankState == true){
      setDescription(textOfDescription[14]);
      audioPiano6Ref.current.play();
    }else if (powerState && e.target.innerText == "Z" && bankState == true){
      setDescription(textOfDescription[15]);
      audioPiano7Ref.current.play();
    }else if (powerState && e.target.innerText == "X" && bankState == true){
      setDescription(textOfDescription[16]);
      audioPiano8Ref.current.play();
    }else if (powerState && e.target.innerText == "C" && bankState == true){
      setDescription(textOfDescription[17]);
      audioPiano9Ref.current.play();
    }
  }

{/*Handle for bank button*/}
  const handleBank = (e) => {
    if(bankState == false && powerState == true){
      setBankState(true);
      setDescription('Smooth Piano Kit');
      e.target.innerText = "Two";
    }else if(bankState == true && powerState == true){
      setBankState(false);
      setDescription('Heater kit');
      e.target.innerText = "One";
    }
  }

{/*Handle for power button*/}
  const handlePower = (e) => {
    if(powerState == false){
      setPowerState(true);
      setDescription('');
      e.target.innerText = "On";
      buttColor = "rgb(54, 91, 92)";
      buttTextColor = "azure"
    }else{
      setPowerState(false);
      setDescription('');
      e.target.innerText = "Off";
      buttColor = "rgb(82, 85, 85)";
      buttTextColor = "rgb(1, 31, 32)";
      {/*All audio playing should be stoped when the button power is switched to off*/}
      audioDrumRef.current.pause();
      audioDrum2Ref.current.pause();
      audioDrum3Ref.current.pause();
      audioDrum4Ref.current.pause();
      audioDrum5Ref.current.pause();
      audioDrum6Ref.current.pause();
      audioDrum7Ref.current.pause();
      audioDrum8Ref.current.pause();
      audioDrum9Ref.current.pause();
      audioPianoRef.current.pause();
      audioPiano2Ref.current.pause();
      audioPiano3Ref.current.pause();
      audioPiano4Ref.current.pause();
      audioPiano5Ref.current.pause();
      audioPiano6Ref.current.pause();
      audioPiano7Ref.current.pause();
      audioPiano8Ref.current.pause();
      audioPiano9Ref.current.pause();
    }
  }

  return (
    <>
      <div id='main'>
        <div id='drum-machine'>
          <div id='button-container'>
            <div id='all-butt'>
              {/*Two audio element are include for both bank ONE and TWO*/}
              <button id='Q' className='drum-pad' onClick={handleClick}>Q<audio className='clip' id='Q' ref={audioDrumRef} src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-1.mp3"><audio ref={audioPianoRef} src="../public/audio-clip/2/chords-1.mp3"></audio></audio></button>
              <button id='W' className='drum-pad' onClick={handleClick}>W<audio className='clip' id='W' ref={audioDrum2Ref} src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-2.mp3"><audio ref={audioPiano2Ref} src="../public/audio-clip/2/chords-2.mp3"></audio></audio></button>
              <button id='E' className='drum-pad' onClick={handleClick}>E<audio className='clip' id='E' ref={audioDrum3Ref} src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-3.mp3"><audio ref={audioPiano3Ref} src="../public/audio-clip/2/chords-3.mp3"></audio></audio></button>
              <button id='A' className='drum-pad' onClick={handleClick}>A<audio className='clip' id='A' ref={audioDrum4Ref} src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-4_1.mp3"><audio ref={audioPiano4Ref} src="../public/audio-clip/2/shaker.mp3"></audio></audio></button>
              <button id='S' className='drum-pad' onClick={handleClick}>S<audio className='clip' id='S' ref={audioDrum5Ref} src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-6.mp3"><audio ref={audioPiano5Ref} src="../public/audio-clip/2/open-hh.mp3"></audio></audio></button>
              <button id='D' className='drum-pad' onClick={handleClick}>D<audio className='clip' id='D' ref={audioDrum6Ref} src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/Dsc_Oh.mp3"><audio ref={audioPiano6Ref} src="../public/audio-clip/2/closed-hh.mp3"></audio></audio></button>
              <button id='Z' className='drum-pad' onClick={handleClick}>Z<audio className='clip' id='Z' ref={audioDrum7Ref} src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/Kick_n_Hat.mp3"><audio ref={audioPiano7Ref} src="../public/audio-clip/2/awesome-house-kick.mp3"></audio></audio></button>
              <button id='X' className='drum-pad' onClick={handleClick}>X<audio className='clip' id='X' ref={audioDrum8Ref} src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/RP4_KICK_1.mp3"><audio ref={audioPiano8Ref} src="../public/audio-clip/2/side-stick.mp3"></audio></audio></button>
              <button id='C' className='drum-pad' onClick={handleClick}>C<audio className='clip' id='C' ref={audioDrum9Ref} src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/Cev_H2.mp3"><audio ref={audioPiano9Ref} src="../public/audio-clip/2/snare.mp3"></audio></audio></button>
            </div>
          </div>
          <div id='control-container'>
            <div className='pannel'>
              <div className='pannel-content'>
                Power
                <Button handle={handlePower} color={buttTextColor} backgroundColor={buttColor} text={"Off"} />
              </div>
              <div className='pannel-content'>
                Bank
                <button onClick={handleBank} className='button-one'>One</button>
              </div>
            </div>
            <Div id='display' text={description} />
          </div>
        </div>
      </div>
      
    </>
  )
}

export default App
