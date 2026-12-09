
import  { useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import calenderIcon from "../../assets/icons/calender_icon.png"

const Calender = () => {
    const [selected, setSelected] = useState();
    const [showCalendar, setShowCalendar] = useState(false);

    return (
        <div className="relative w-72">

            {/* Input Field */}
           <div className="relative">
             <img src={calenderIcon} alt="" className="absolute z-1 max-w-5 w-full right-4 top-3"/>
            <input
                type="text"
                placeholder="Select Date"
                value={selected ? selected.toLocaleDateString() : ""}
                onClick={() => setShowCalendar(!showCalendar)}
                readOnly
                className="w-full border-hidden bg-inputBG2 outline-hidden p-3 rounded-lg cursor-pointer"
            />
           </div>

            {/* Calendar */}
            {showCalendar && (
                <div className="absolute top-14 left-0 z-50 bg-white shadow-lg rounded-lg">
                    <DayPicker
                        mode="single"
                        selected={selected}
                        onSelect={(date) => {
                            setSelected(date);
                            setShowCalendar(false);
                        }}
                    />
                </div>
            )}

        </div>
    );
};

export default Calender;
