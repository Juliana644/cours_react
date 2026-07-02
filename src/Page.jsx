import "./style.css";
function Page() {
  return (
    <>
      <div className="title">
        <h1>Flight Booking Online Platform</h1>
      </div>
      <div className="fligth-container">
        <label htmlFor="">From :</label>
        <select name="" id="origin">
          <option value="">Bangkok - Thailand</option>
        </select>
        <label htmlFor="">Destination :</label>
        <select name="" id="destination">
          <option
            value=""
            id="title-destination"
            disabled
            defaultValue={""}
            hidden
          >
            Where to?
          </option>
          <option value="1000">Paris - French</option>
          <option value="2500">New York - USA</option>
          <option value="2700">Rome - Italy</option>
        </select>
        <label htmlFor="">Date :</label>
        <input
          placeholder="When is your trip?"
          type="text"
          autoFocus="(this.type='date')"
          id="date"
        />
      </div>
      <div className="status">
        <ul className="showcase">
          <li>
            <div className="seat"></div>
            <small>Availabel</small>
          </li>
          <li>
            <div className="seat selected"></div>
            <small>Select</small>
          </li>
          <li>
            <div className="seat occupited"></div>
            <small>Unavailable</small>
          </li>
        </ul>
      </div>
      <div className="container">
        <div className="captan"></div>
        <div className="row" id="first-row">
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
        </div>
        <div className="row">
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
        </div>
        <div className="row">
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat occupited"></div>
          <div className="seat occupited"></div>
          <div className="seat"></div>
          <div className="seat"></div>
        </div>
        <div className="row" id="mid-row">
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
        </div>
        <div className="row">
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat occupited"></div>
          <div className="seat occupited"></div>
        </div>
        <div className="row">
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
        </div>
        <div className="row">
          <div className="seat occupited"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
        </div>
        <div className="row">
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat occupited"></div>
          <div className="seat occupited"></div>
          <div className="seat"></div>
        </div>
        <div className="row">
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
          <div className="seat"></div>
        </div>
      </div>
      <div className="summary">
        <p className="text">
          Price per seat : <span id="priceperseat">&nbsp;</span> USD &nbsp; |
          &nbsp; Seat selected :<span id="count">0</span> seat &nbsp;|&nbsp;
          Total payment : <span id="total">0</span> USD
        </p>
      </div>
      <div className="bg"></div>
    </>
  );
}

export default Page;
