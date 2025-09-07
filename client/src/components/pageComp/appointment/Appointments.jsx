import React, { useEffect } from "react";
import specialist1 from "../../../assets/images/doctors/01.jpg";
import specialist2 from "../../../assets/images/doctors/02.jpg";
import specialist3 from "../../../assets/images/doctors/03.jpg";
import icon from "../../../assets/images/icon.png";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllAppointmentSlice,
  cancelAppointmentSlice,
} from "../../../redux/slice/appointment";
import moment from "moment";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimesCircle } from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { removeAppointmentApi } from "../../../redux/api/appointment";
import { Local_User } from "../../layout/LocalUser";

// Initialize react-toastify
const Appointments = () => {
  const dispatch = useDispatch();
  const { appointments, loading } = useSelector((state) => state?.appointment);

  useEffect(() => {
    dispatch(getAllAppointmentSlice());
  }, [dispatch]);

  const handleCancel = async (id) => {
    try {
      const res = await removeAppointmentApi(id);
      if (res.data.success) {
        toast.success("Appointment canceled successfully!");
        dispatch(getAllAppointmentSlice());
      }
    } catch (error) {
      toast.error("Error canceling appointment!");
    }
  };

  const currentDate = moment().startOf("day"); // Current date without time

  // Sort and filter appointments to include only future ones for the logged-in user
  const sortedAppointments = appointments
    .filter((a) => {
      const appointmentDate = moment(a.appointmentDate);
      return (
        appointmentDate.isValid() && // Check if the date is valid
        appointmentDate.isAfter(currentDate) && // Check if the date is in the future
        a?.user?._id === Local_User?._id // Ensure the appointment belongs to the logged-in user
      );
    })
    .sort((a, b) => new Date(a.appointmentDate) - new Date(b.appointmentDate)); // Ascending order

  return (
    <div>
      {loading ? (
        <div>
          <h6 className="text-center py-5">Loading...</h6>
        </div>
      ) : (
        <section className="section team-area pt-80 pb-40 bg-gray">
          <div className="container">
            <div className="row mb-30">
              <div className="col-lg-7 col-md-8 col-sm-10 col-xs-12 col-xs-center t-center mb-40">
                <h2 className="section-title mb-20 font-22 t-uppercase">
                  Your Appointments
                </h2>
                <div className="heart-line">
                  <img src={icon} alt="Heart Icon" />
                </div>
              </div>
            </div>
            <div className="team-members row">
              {sortedAppointments.length > 0 ? (
                sortedAppointments.map((item, index) => (
                  <div className="col-md-3 col-sm-6 mb-4" key={index}>
                    <div className="single-member card">
                      <div className="single-member-content card-body">
                        <h5 className="mb-2 font-15 t-uppercase">
                          <a href="doctor-details-2.html">{`${item.firstName} ${item.lastName}`}</a>
                        </h5>
                        <h6 className="color-mid font-12 t-uppercase mb-2">
                          <small>Booked by: </small>
                          {item.user.name}
                        </h6>
                        <h6 className="color-mid font-12 t-uppercase mb-2">
                          <small>Doctor: </small>
                          {item?.doctor?.name}
                        </h6>
                        <p>Name: {item?.firstName} {item?.lastName}</p>
                        <p>Email: {item.email}</p>
                        <p>Phone: {item.phoneNumber}</p>
                        <p>Gender: {item.gender}</p>
                        <p>
                          Appointment Date:{" "}
                          {moment(item.appointmentDate).format(
                            "MMMM Do YYYY, h:mm:ss a"
                          )}
                        </p>
                        <p>Message: {item.message}</p>
                        <button
                          className="btn btn-danger btn-sm mt-3"
                          onClick={() => handleCancel(item._id)}
                        >
                          <FontAwesomeIcon icon={faTimesCircle} /> Cancel
                          Appointment
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center">No upcoming appointments found.</p>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Appointments;
