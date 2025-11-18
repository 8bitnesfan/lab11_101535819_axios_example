import React, { Component } from "react";
import axios from "axios";
import { Card, Button, Container } from "react-bootstrap";

class PersonList extends Component {
    state = {
        persons: [],
    };

    componentDidMount() {
        axios
            .get("https://randomuser.me/api/?results=10")
            .then((res) => {
                const persons = res.data.results;
                this.setState({ persons });
            })
            .catch((err) => console.log(err));
    }

    render() {
        return (
            <Container style={{ background: "teal", padding: "20px" }}>
                <h2 className="text-center p-3" style={{ background: "limegreen", color: "white" }}>
                    User List
                </h2>

                {this.state.persons.map((p, index) => (
                    <Card key={index} className="m-3 p-3" style={{ background: "aqua" }}>
                        <div className="d-flex">
                            <img
                                src={p.picture.large}
                                alt="User"
                                style={{
                                    borderRadius: "50%",
                                    marginRight: "20px",
                                    width: "150px",
                                    height: "150px",
                                }}
                            />

                            <div>
                                <h4>
                                    {p.name.title} {p.name.first} {p.name.last} - {p.login.uuid}
                                </h4>
                                <p><strong>User Name:</strong> {p.login.username}</p>
                                <p><strong>Gender:</strong> {p.gender.toUpperCase()}</p>
                                <p><strong>Time Zone Description:</strong> {p.location.timezone.description}</p>
                                <p>
                                    <strong>Address:</strong> {p.location.street.number}{" "}
                                    {p.location.street.name}, {p.location.city}, {p.location.state},{" "}
                                    {p.location.country} - {p.location.postcode}
                                </p>
                                <p><strong>Email:</strong> {p.email}</p>
                                <p>
                                    <strong>Birth Date & Age:</strong>{" "}
                                    {p.dob.date.slice(0, 10)} ({p.dob.age})
                                </p>
                                <p><strong>Register Date:</strong> {p.registered.date.slice(0, 10)}</p>
                                <p><strong>Phone:</strong> {p.phone}</p>

                                <Button variant="primary">Details</Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </Container>
        );
    }
}

export default PersonList;
