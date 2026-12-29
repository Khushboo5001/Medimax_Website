import { useEffect, useState } from "react";
import { submitEnquiry } from "../api";
import { COMPANY, waLink } from "../data/company";
import toast from "react-hot-toast";

const initialForm = {
    name: "",
    phone: "",
    district_city: "",
    enquiry_type: "",
    requirement: ""
};

const EnquiryPopup = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [nextShowTime, setNextShowTime] = useState(() => {
        const saved = Number(localStorage.getItem("enquiryNextShow"));
        return saved || Date.now() + 4000;
    });

    const [formData, setFormData] = useState(initialForm);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Popup timing
    useEffect(() => {
        if (localStorage.getItem("enquirySubmitted") === "true") {
            return;
        }

        if (isOpen) return;

        const timer = setTimeout(() => {
            if (localStorage.getItem("enquirySubmitted") !== "true") {
                setIsOpen(true);
            }
        }, Math.max(0, nextShowTime - Date.now()));

        return () => clearTimeout(timer);
    }, [nextShowTime, isOpen]);

    // Close and show again after 10 minutes
    const handleClose = () => {
        setIsOpen(false);
        setError("");

        if (localStorage.getItem("enquirySubmitted") === "true") {
            return;
        }

        const nextTime = Date.now() + 10 * 60 * 1000;

        localStorage.setItem("enquiryNextShow", String(nextTime));
        setNextShowTime(nextTime);
    };

    // Update form fields
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // Submit enquiry
    const handleSubmit = async (event) => {
        event.preventDefault();

        if (loading) return;

        setLoading(true);
        setError("");

        const submittedData = { ...formData };
        const whatsappUrl = waLink(
            `Hello ${COMPANY.name}, I have submitted a business enquiry.
Name: ${submittedData.name}
Phone: ${submittedData.phone}
District/City: ${submittedData.district_city}
Enquiry Type: ${submittedData.enquiry_type}
Requirement: ${submittedData.requirement || "Please share catalogue and price list."}`
        );

        // Open tab synchronously within user gesture so popup blockers don't block WhatsApp
        const waWindow = window.open("", "_blank");

        try {
            const response = await submitEnquiry(submittedData);

            if (response.success) {
                localStorage.setItem("enquirySubmitted", "true");
                localStorage.removeItem("enquiryNextShow");

                if (waWindow) {
                    waWindow.opener = null;
                    waWindow.location.replace(whatsappUrl);
                } else {
                    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
                }

                toast.success("Your enquiry has been submitted successfully!");
                setFormData(initialForm);
                handleClose();
            } else {
                waWindow?.close();
                setError(response.message || "Submission failed.");
            }
        } catch (err) {
            waWindow?.close();
            setError(
                err.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    const inputStyle = `
        w-full rounded-xl border border-gray-200
        bg-gray-50 px-4 py-3 text-sm text-gray-900
        placeholder:text-gray-400
        focus:border-red-500 focus:bg-white
        focus:outline-none focus:ring-2 focus:ring-red-100
        transition
    `;

    const labelStyle =
        "mb-1.5 block text-sm font-semibold text-gray-700";

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="enquiry-heading"
                className="relative max-h-[90dvh] w-full max-w-lg overflow-y-auto bg-white shadow-2xl"
            >
                {/* Header */}
                <div className="relative overflow-hidden bg-gradient-to-br from-red-700 via-red-600 to-red-500 px-6 pb-6 pt-7 text-white sm:px-8">
                    <div className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-white/10" />

                    <button
                        type="button"
                        onClick={handleClose}
                        disabled={loading}
                        aria-label="Close enquiry popup"
                        className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-2xl leading-none transition hover:bg-white/30"
                    >
                        ×
                    </button>



                    <h2
                        id="enquiry-heading"
                        className=" text-2xl font-bold sm:text-2xl"
                    >
                        Business Enquiry
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-red-50">
                        Interested in PCD Franchise or Third Party
                        Manufacturing? Connect with our team.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4 p-5 sm:p-8"
                >
                    {/* Name */}
                    <div>
                        <label
                            htmlFor="enquiry-name"
                            className={labelStyle}
                        >
                            Full Name <span className="text-red-600">*</span>
                        </label>

                        <input
                            id="enquiry-name"
                            name="name"
                            type="text"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                            className={inputStyle}
                            required
                        />
                    </div>

                    {/* Phone and City */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label
                                htmlFor="enquiry-phone"
                                className={labelStyle}
                            >
                                Phone Number <span className="text-red-600">*</span>
                            </label>

                            <input
                                id="enquiry-phone"
                                name="phone"
                                type="tel"
                                inputMode="numeric"
                                maxLength={12}
                                pattern="[0-9]{10}"
                                title="Enter exactly 10 digits"
                                placeholder="Enter mobile number"
                                value={formData.phone}
                                onChange={(event) => {
                                    const phone = event.target.value
                                        .replace(/\D/g, "")
                                        .slice(0, 10);

                                    setFormData((previous) => ({
                                        ...previous,
                                        phone
                                    }));
                                }}
                                className={inputStyle}
                                required
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="enquiry-city"
                                className={labelStyle}
                            >
                                District / City <span className="text-red-600">*</span>
                            </label>

                            <input
                                id="enquiry-city"
                                name="district_city"
                                type="text"
                                placeholder="Enter city"
                                value={formData.district_city}
                                onChange={handleChange}
                                className={inputStyle}
                                required
                            />
                        </div>
                    </div>

                    {/* Enquiry Type */}
                    <div>
                        <label
                            htmlFor="enquiry-type"
                            className={labelStyle}
                        >
                            Enquiry Type <span className="text-red-600">*</span>
                        </label>

                        <select
                            id="enquiry-type"
                            name="enquiry_type"
                            value={formData.enquiry_type}
                            onChange={handleChange}
                            className={`${inputStyle} cursor-pointer`}
                            required
                        >
                            <option value="" disabled>
                                Select enquiry type
                            </option>

                            <option value="PCD Franchise">
                                PCD Franchise
                            </option>

                            <option value="Third Party Manufacturing">
                                Third Party Manufacturing
                            </option>
                        </select>
                    </div>

                    {/* Requirement */}
                    <div>
                        <label
                            htmlFor="enquiry-requirement"
                            className={labelStyle}
                        >
                            Requirement{" "}

                        </label>

                        <textarea
                            id="enquiry-requirement"
                            name="requirement"
                            placeholder="Tell us about your requirements..."
                            rows={2}
                            value={formData.requirement}
                            onChange={handleChange}
                            className={`${inputStyle} resize-y`}
                        />
                    </div>

                    {/* Error message */}
                    {error && (
                        <p
                            role="alert"
                            className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
                        >
                            {error}
                        </p>
                    )}

                    {/* Submit button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3.5 text-base font-bold text-white shadow-lg shadow-red-600/20 transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Submitting..." : "Submit Enquiry"}
                        {!loading && <span aria-hidden="true">→</span>}
                    </button>

                    <p className="text-center text-xs leading-relaxed text-gray-500">
                        Your enquiry will be saved and opened in WhatsApp to notify our team.
                    </p>
                </form>

            </div>
        </div>
    );
};

export default EnquiryPopup;