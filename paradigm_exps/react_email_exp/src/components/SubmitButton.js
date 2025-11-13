import { useState } from "react";

const SubmitButton = () => {
    const [isSubmitted, setIsSubmitted] = useState(false)

    const submitHanlder = () => {
        setIsSubmitted(btnState => !btnState)
    }

    return (
        <div style={btnContainer}>
            <h2>Toggling a submit button</h2>
            <button style={buttonStyle} onClick={submitHanlder}>{isSubmitted ? "Loading" : "Submit"}</button>
        </div>
    )
}
const btnContainer = {
    display: "grid",
    justifyContent: "center"
}
const buttonStyle = {
    backgroundColor: "blue",
    color: "white",
    fontSize: "2em"
}

export default SubmitButton;

