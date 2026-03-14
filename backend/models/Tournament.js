const mongoose = require('mongoose');

const tournamentSchema = new mongoose.Schema({
    title: { type: String, required: true },
    map: { type: String, required: true }, // Example: Bermuda, Purgatory
    mode: { type: String, required: true }, // Example: Solo, Duo, Squad
    entryFee: { type: Number, required: true },
    prizePool: { type: Number, required: true },
    totalSlots: { type: Number, required: true },
    joinedPlayers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // যারা স্লট কিনবে
    matchTime: { type: Date, required: true },
    roomId: { type: String, default: null }, // অটোমেটিক মেসেজের জন্য
    roomPassword: { type: String, default: null },
    status: { type: String, enum: ['upcoming', 'ongoing', 'completed'], default: 'upcoming' },
    winners: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }] // লিডারবোর্ডের জন্য
}, { timestamps: true });

module.exports = mongoose.model('Tournament', tournamentSchema);
