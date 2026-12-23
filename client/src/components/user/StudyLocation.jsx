import { useState } from "react"
import { Link } from "react-router-dom"
import { Alert, Button, Container, Spinner } from "reactstrap"

function StudyLocation() {
    const [location, setLocation] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    const [message, setMessage] = useState("")

    const handleLocation = () => {
        setMessage("")

        if (!navigator.geolocation) {
            setMessage("Your browser does not support location.")
            return
        }

        setIsLoading(true)

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                    accuracy: position.coords.accuracy
                })

                setIsLoading(false)
            },

            (error) => {
                if (error.code === 1) {
                    setMessage(
                        "Allow location access in your browser and try again."
                    )
                } else if (error.code === 2) {
                    setMessage(
                        "Location is unavailable. Check your device settings."
                    )
                } else {
                    setMessage(
                        "Getting your location took too long. Please try again."
                    )
                }

                setIsLoading(false)
            },

            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0
            }
        )
    }

    return (
        <Container fluid className="tasks-page">
            <div className="study-location-page">
                <div className="tasks-heading">
                    <h1>Study Location</h1>

                    <Button
                        tag={Link}
                        to="/welcome"
                        color="light"
                    >
                        Back to Welcome
                    </Button>
                </div>

                {message && (
                    <Alert color="danger">{message}</Alert>
                )}

                <div className="study-location-card">
                    <div className="study-location-heading">
                        <h2>Find Your Study Spot</h2>

                        <p>
                            Use your location to explore nearby
                            libraries and plan your next study session.
                        </p>
                    </div>

                    <div className="study-location-actions">
                        <Button
                            color="dark"
                            onClick={handleLocation}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <Spinner size="sm" />
                                    {" "}Finding location...
                                </>
                            ) : (
                                location
                                    ? "Update My Location"
                                    : "Use My Location"
                            )}
                        </Button>

                        {location && (
                            <a
                                className="btn study-library-button"
                                href={
                                    "https://www.google.com/maps/search/?api=1&query=" +
                                    encodeURIComponent(
                                        "libraries near " +
                                        location.latitude + "," +
                                        location.longitude
                                    )
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Find Nearby Libraries
                            </a>
                        )}
                    </div>

                    {location ? (
                        <>
                            <iframe
                                className="study-location-map"
                                title="Your current location"
                                src={
                                    "https://maps.google.com/maps?q=" +
                                    location.latitude + "," +
                                    location.longitude +
                                    "&z=15&output=embed"
                                }
                                loading="lazy"
                                allowFullScreen
                            />

                            <div className="study-location-details">
                                <p>
                                    Your current location · Approximate
                                    accuracy:{" "}
                                    {Math.round(location.accuracy)} metres
                                </p>

                                <p>
                                    {location.latitude.toFixed(6)},{" "}
                                    {location.longitude.toFixed(6)}
                                </p>
                            </div>

                            <p className="study-location-note">
                                Nearby library results open in Google Maps.
                            </p>
                        </>
                    ) : (
                        <div className="study-location-empty">
                            <div className="study-location-symbol">
                                ◎
                            </div>

                            <h3>Choose Where to Focus</h3>

                            <p>
                                Press Use My Location and allow
                                location access to display your map.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </Container>
    )
}

export default StudyLocation