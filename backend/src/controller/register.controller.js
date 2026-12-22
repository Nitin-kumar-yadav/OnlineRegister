import { Register } from "../model/register.model.js";
import { Data } from "../model/data.model.js";
import mongoose from "mongoose";// * createRegister controller for create a new register

// TODO: Create register controller new 
export const createRegister = async (req, res) => {
    try {
        const { registerName, startLetterNumber, startSerialNumber } = req.body;
        if (!registerName || !registerName.trim()) {
            return res.status(400).json({ message: "Register name is required" });
        }

        const rawStart =
            startLetterNumber !== undefined && startLetterNumber !== null && startLetterNumber !== ""
                ? startLetterNumber
                : startSerialNumber;

        let startNum = 1;
        if (rawStart !== undefined && rawStart !== null && rawStart !== "") {
            const parsed = Number(rawStart);
            if (!Number.isInteger(parsed) || parsed < 0) {
                return res.status(400).json({
                    message: "Starting letter number must be a non-negative whole number",
                });
            }
            startNum = parsed;
        }

        const register = await Register.create({
            registerName: registerName.trim(),
            startLetterNumber: startNum,
            nextLetterNumber: startNum,
        });
        return res.status(201).json({ message: "Register created successfully", register });
    } catch (error) {
        console.log(error);
        if (error.code === 11000) {
            return res.status(409).json({ message: "Register name already exists" });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
}


// TODO: Get Register Information 


export const getRegisters = async (req, res) => {
    try {
        const registers = await Register.find();
        return res.status(200).json(registers);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// TODO: Set register field 
export const setFields = async (req, res) => {
    try {
        const { registerId } = req.params;
        const { fields } = req.body;

        if (!mongoose.Types.ObjectId.isValid(registerId)) {
            return res.status(400).json({ message: "Invalid register ID" });
        }

        if (!fields || !Array.isArray(fields) || fields.length === 0) {
            return res.status(400).json({ message: "Fields array is required" });
        }

        const register = await Register.findById(registerId);
        if (!register) {
            return res.status(404).json({ message: "Register not found" });
        }
        if (register.fields && register.fields.length > 0) {
            return res.status(400).json({ message: "Fields are already set. Headers can only be set once." });
        }

        register.fields = fields;
        await register.save();

        return res.status(200).json({ message: "Fields set successfully", register });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// TODO: Register field get by register ID
export const getFields = async (req, res) => {
    try {
        const { registerId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(registerId)) {
            return res.status(400).json({ message: "Invalid register ID" });
        }

        const register = await Register.findById(registerId).select(
            "fields registerName startLetterNumber nextLetterNumber startSerialNumber nextSerialNumber"
        );
        if (!register) {
            return res.status(404).json({ message: "Register not found" });
        }

        return res.status(200).json(register);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// TODO: Update letter or serial number where you want to start 
export const updateLetterNumber = async (req, res) => {
    try {
        const { registerId } = req.params;
        const { startLetterNumber, startSerialNumber } = req.body;
        const rawNumber =
            startLetterNumber !== undefined && startLetterNumber !== null && startLetterNumber !== ""
                ? startLetterNumber
                : startSerialNumber;

        if (!mongoose.Types.ObjectId.isValid(registerId)) {
            return res.status(400).json({ message: "Invalid register ID" });
        }

        const parsed = Number(rawNumber);
        if (
            rawNumber === undefined ||
            rawNumber === null ||
            rawNumber === "" ||
            !Number.isInteger(parsed) ||
            parsed < 0
        ) {
            return res.status(400).json({
                message: "Letter number must be a non-negative whole number",
            });
        }

        const register = await Register.findById(registerId);
        if (!register) {
            return res.status(404).json({ message: "Register not found" });
        }

        const entryCount = await Data.countDocuments({ registerId });
        if (entryCount === 0) {
            register.startLetterNumber = parsed;
        }
        register.nextLetterNumber = parsed;
        await register.save();

        return res.status(200).json({
            message: "Letter number updated successfully",
            startLetterNumber: register.startLetterNumber ?? register.startSerialNumber ?? parsed,
            nextLetterNumber: register.nextLetterNumber,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};


// TODO: Helper to check if an IP is private/local
const isPrivateIp = (ip) => {
    if (!ip) return true;
    return (
        ip === "127.0.0.1" ||
        ip === "localhost" ||
        ip === "::1" ||
        ip.startsWith("10.") ||
        ip.startsWith("172.16.") || ip.startsWith("172.17.") || ip.startsWith("172.18.") ||
        ip.startsWith("172.19.") || ip.startsWith("172.2") || ip.startsWith("172.3") ||
        ip.startsWith("192.168.") ||
        ip === "unknown"
    );
};

// TODO: Helper to reliably extract the client's public IP
const getClientIp = async (req) => {
    // # Check common proxy/CDN headers in priority order
    const headerNames = [
        "cf-connecting-ip",        // Cloudflare
        "x-real-ip",               // Nginx
        "x-client-ip",             // Apache
        "x-forwarded-for",         // Standard proxy header
        "forwarded",               // RFC 7239
        "x-appengine-user-ip",     // Google App Engine
        "true-client-ip",          // Akamai / Cloudflare Enterprise
    ];

    let ip;

    for (const header of headerNames) {
        const value = req.headers[header];
        if (value) {
            // # x-forwarded-for can be comma-separated: "client, proxy1, proxy2"
            ip = value.split(",")[0].trim();
            break;
        }
    }

    // # Fall back to Express req.ip
    if (!ip) {
        ip = req.ip || req.connection?.remoteAddress || req.socket?.remoteAddress || "unknown";
    }

    // # Normalize IPv6-mapped IPv4 (e.g. "::ffff:127.0.0.1" -> "127.0.0.1")
    if (ip && ip.startsWith("::ffff:")) {
        ip = ip.replace("::ffff:", "");
    }
    if (ip === "::1") {
        ip = "127.0.0.1";
    }

    // # If IP is private/local, fetch the public IP from an external service
    if (isPrivateIp(ip)) {
        try {
            const response = await fetch("https://api.ipify.org?format=json");
            const data = await response.json();
            if (data.ip) ip = data.ip;
        } catch (err) {

        }
    }

    return ip;
};

// TODO: Enter data in register
export const addEntry = async (req, res) => {
    try {
        const { registerId } = req.params;
        const { data } = req.body;

        if (!mongoose.Types.ObjectId.isValid(registerId)) {
            return res.status(400).json({ message: "Invalid register ID" });
        }

        if (!data || Object.keys(data).length === 0) {
            return res.status(400).json({ message: "Data is required" });
        }

        const register = await Register.findById(registerId);
        if (!register) {
            return res.status(404).json({ message: "Register not found" });
        }

        if (!register.fields || register.fields.length === 0) {
            return res.status(400).json({ message: "Set fields/headers first before adding data" });
        }

        const fieldNames = register.fields.map(f => f.name);
        const dataKeys = Object.keys(data);
        const invalidKeys = dataKeys.filter(key => !fieldNames.includes(key));

        if (invalidKeys.length > 0) {
            return res.status(400).json({
                message: `Invalid fields: ${invalidKeys.join(", ")}. Allowed fields: ${fieldNames.join(", ")}`
            });
        }

        const systemIP = await getClientIp(req);

        // # Initialize nextLetterNumber for legacy registers if missing
        if (register.nextLetterNumber === undefined || register.nextLetterNumber === null) {
            const existingCount = await Data.countDocuments({ registerId });
            const baseStart = register.startLetterNumber ?? register.startSerialNumber ?? 1;
            const initialNext = register.nextSerialNumber ?? (baseStart + existingCount);
            await Register.updateOne(
                {
                    _id: registerId,
                    $or: [
                        { nextLetterNumber: { $exists: false } },
                        { nextLetterNumber: null },
                    ],
                },
                { $set: { startLetterNumber: baseStart, nextLetterNumber: initialNext } }
            );
        }

        // # Atomically claim the current letter number and increment for the next entry
        const updatedRegister = await Register.findByIdAndUpdate(
            registerId,
            { $inc: { nextLetterNumber: 1 } },
            { new: false }
        );
        const letterNumber =
            updatedRegister?.nextLetterNumber ??
            register.nextLetterNumber ??
            register.nextSerialNumber ??
            register.startLetterNumber ??
            register.startSerialNumber ??
            1;

        const newEntry = await Data.create({ registerId, letterNumber, data, systemIP });
        return res.status(201).json({
            message: "Entry added successfully",
            data: newEntry,
            nextLetterNumber: letterNumber + 1,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

// TODO: Get all entries by register ID;

export const getEntries = async (req, res) => {
    try {
        const { registerId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(registerId)) {
            return res.status(400).json({ message: "Invalid register ID" });
        }

        const page = Math.max(1, parseInt(req.query.page) || 1);
        const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 20));
        const dateFilter = req.query.date; // YYYY-MM-DD

        const query = { registerId };

        if (dateFilter) {
            const startOfDay = new Date(dateFilter + "T00:00:00.000Z");
            const endOfDay = new Date(dateFilter + "T23:59:59.999Z");
            if (!isNaN(startOfDay.getTime())) {
                query.createdAt = { $gte: startOfDay, $lte: endOfDay };
            }
        }

        const totalEntries = await Data.countDocuments(query);
        const totalPages = Math.max(1, Math.ceil(totalEntries / limit));
        const skip = (page - 1) * limit;

        const entries = await Data.find(query)
            .sort({ createdAt: -1, _id: -1 })
            .skip(skip)
            .limit(limit);

        return res.status(200).json({
            entries,
            totalEntries,
            totalPages,
            currentPage: page,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

// TODO: Get all entries for specific register;;


export const getAllEntries = async (req, res) => {
    try {
        const { registerId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(registerId)) {
            return res.status(400).json({ message: "Invalid register ID" });
        }

        const dateFilter = req.query.date;
        const query = { registerId };

        if (dateFilter) {
            const startOfDay = new Date(dateFilter + "T00:00:00.000Z");
            const endOfDay = new Date(dateFilter + "T23:59:59.999Z");
            if (!isNaN(startOfDay.getTime())) {
                query.createdAt = { $gte: startOfDay, $lte: endOfDay };
            }
        }

        const entries = await Data.find(query).sort({ createdAt: -1, _id: -1 });
        return res.status(200).json(entries);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const updateEntry = async (req, res) => {
    try {
        const { id } = req.params;
        const { data } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid entry ID" });
        }

        if (!data || Object.keys(data).length === 0) {
            return res.status(400).json({ message: "Data is required" });
        }

        const existingEntry = await Data.findById(id);
        if (!existingEntry) {
            return res.status(404).json({ message: "Entry not found" });
        }

        // # Validate data keys against register headers
        const register = await Register.findById(existingEntry.registerId);
        if (register && register.fields && register.fields.length > 0) {
            const fieldNames = register.fields.map(f => f.name);
            const invalidKeys = Object.keys(data).filter(key => !fieldNames.includes(key));
            if (invalidKeys.length > 0) {
                return res.status(400).json({
                    message: `Invalid fields: ${invalidKeys.join(", ")}. Allowed fields: ${fieldNames.join(", ")}`
                });
            }
        }

        existingEntry.data = data;
        existingEntry.markModified("data");
        await existingEntry.save();

        return res.status(200).json({ message: "Entry updated successfully", data: existingEntry });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const deleteEntry = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid entry ID" });
        }

        const deletedEntry = await Data.findByIdAndDelete(id);
        if (!deletedEntry) {
            return res.status(404).json({ message: "Entry not found" });
        }

        return res.status(200).json({ message: "Entry deleted successfully" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

// TODO:Delete Register;;


export const deleteRegister = async (req, res) => {
    try {
        const { registerId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(registerId)) {
            return res.status(400).json({ message: "Invalid register ID" });
        }

        const register = await Register.findById(registerId);
        if (!register) {
            return res.status(404).json({ message: "Register not found" });
        }

        // Delete all entries related to this register
        const deletedEntries = await Data.deleteMany({ registerId });

        // Delete the register itself
        await Register.findByIdAndDelete(registerId);

        return res.status(200).json({
            message: "Register and all related entries deleted successfully",
            deletedEntriesCount: deletedEntries.deletedCount
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};
