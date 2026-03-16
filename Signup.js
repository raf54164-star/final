import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        if (name === "" || password === "" || email === "") {
            alert("Please fill all fields");
            return;
        }
        setLoading(true);
        const user = {
            name: name,
            email: email,
            password: password,
        };
        // Simulate async signup
        setTimeout(() => {
            localStorage.setItem("user", JSON.stringify(user));
            alert("Signup Successful!");
            setLoading(false);
            navigate("/mains");
        }, 1000);
    };

    return (
        <form
            className="card2"
            style={{ width: "24rem", margin: "100px auto", boxSizing: "border-box", padding: "4px" }}
            onSubmit={handleSignup}
            autoComplete="off"
        >
            <h2>Signup</h2>
            <input
                type="text"
                placeholder="Pick a username"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ width: "70%", alignItems: "center", padding: "6px", marginBottom: "10px" }}
            />
            <br />
            <input
                type="email"
                placeholder="yourname@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ width: "70%", alignItems: "center", padding: "6px", marginBottom: "10px" }}
            />
            <br />
            <input
                type="password"
                placeholder="Enter a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: "70%", alignItems: "center", padding: "6px", marginBottom: "10px" }}
            />
            <br />
            <button
                type="submit"
                disabled={loading}
                style={{
                    width: "30%",
                    padding: "10px",
                    background: loading ? "#ccc" : "#007bff",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: loading ? "not-allowed" : "pointer",
                }}
            >
                {loading ? "Signing up..." : "Sign Up"}
            </button>
        </form>
    );
}
export default Signup;

