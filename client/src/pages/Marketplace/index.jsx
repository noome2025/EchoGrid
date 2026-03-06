import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ListingCard from './ListingCard';
import BuyModal from './BuyModal';
import { generateRealisticPrice, clampPrice } from '../../utils/pricingUtils';

const Marketplace = () => {
    const navigate = useNavigate();
    const [listings, setListings] = useState([
        {
            _id: '1',
            sellerId: { name: 'Sarah Jenkins' },
            energyAmount: 145.5,
            pricePerUnit: clampPrice(4.50),
            type: 'SOLAR',
            distance: '0.2 km',
            rating: 4.9,
            sales: 126,
            avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704a'
        },
        {
            _id: '2',
            sellerId: { name: 'Green Oaks Apartments' },
            energyAmount: 320.0,
            pricePerUnit: clampPrice(4.25),
            type: 'WIND/SOLAR',
            distance: '0.5 km',
            rating: 4.8,
            sales: 89,
            avatar: 'https://i.pravatar.cc/150?u=b052581f4e29026704b'
        },
        {
            _id: '3',
            sellerId: { name: 'Elena Thompson' },
            energyAmount: 78.5,
            pricePerUnit: clampPrice(5.75),
            type: 'HYDRO',
            distance: '0.9 km',
            rating: 5.0,
            sales: 156,
            avatar: 'https://i.pravatar.cc/150?u=c062581f4e29026704c'
        }
    ]);

    const [selectedListing, setSelectedListing] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [loadingListings, setLoadingListings] = useState(false);

    useEffect(() => {
        // Optionally fetch listings from API
        // const fetchListings = async () => {
        //   try {
        //     const res = await axios.get('http://localhost:5000/listings');
        //     setListings(res.data);
        //   } catch (err) {
        //     console.error('Error fetching listings:', err);
        //   }
        // };
        // fetchListings();
    }, []);

    const handleBuy = (listing) => {
        setSelectedListing(listing);
        setShowModal(true);
    };

    const handleConfirmPurchase = (amount) => {
        setShowModal(false);
        // Calculate totals with clamped pricing
        const clampedPrice = clampPrice(selectedListing.pricePerUnit || 4.50);
        const subtotal = amount * clampedPrice;
        const fee = subtotal * 0.02;
        const totalCost = subtotal + fee;

        // Navigate to Checkout with order data
        navigate('/checkout', {
            state: {
                seller: {
                    name: selectedListing.sellerId?.name,
                    verified: true,
                    rating: selectedListing.rating,
                    trades: selectedListing.sales,
                    image: selectedListing.avatar
                },
                energyAmount: amount,
                ratePerUnit: selectedListing.pricePerUnit,
                networkFee: fee,
                totalCost: totalCost
            }
        });
    };

    return (
        <div className="min-h-screen bg-[#f8fafc]">
            {/* Header */}
            <div className="bg-white border-b border-[#e2e8f0] py-8 px-8">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-4xl font-black text-[#0f172a] mb-2">Energy Marketplace</h1>
                    <p className="text-[#64748b] text-lg">Discover energy from trusted local producers in your area</p>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white border-b border-[#e2e8f0] py-6 px-8 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto flex items-center gap-4 overflow-x-auto pb-2">
                    <button className="bg-[#0d59f2] text-white font-bold px-6 py-2.5 rounded-xl whitespace-nowrap transition hover:bg-blue-700 shadow-md shadow-blue-500/20">
                        Lowest Price
                    </button>
                    <button className="bg-white border border-[#e2e8f0] text-[#64748b] font-bold px-6 py-2.5 rounded-xl whitespace-nowrap hover:bg-[#f8fafc] transition">
                        Nearest
                    </button>
                    <button className="bg-white border border-[#e2e8f0] text-[#64748b] font-bold px-6 py-2.5 rounded-xl whitespace-nowrap hover:bg-[#f8fafc] transition">
                        Best Rated
                    </button>
                    <button className="bg-white border border-[#e2e8f0] text-[#64748b] font-bold px-6 py-2.5 rounded-xl whitespace-nowrap hover:bg-[#f8fafc] transition">
                        Renewable Mix
                    </button>
                </div>
            </div>

            {/* Listings Grid */}
            <div className="max-w-7xl mx-auto px-8 py-12">
                {loadingListings ? (
                    <div className="flex items-center justify-center py-16">
                        <div className="text-center">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0d59f2] mx-auto mb-4"></div>
                            <p className="text-[#64748b] font-medium">Loading energy listings...</p>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {listings.map((listing) => (
                            <ListingCard
                                key={listing._id}
                                listing={listing}
                                onBuy={handleBuy}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Buy Modal */}
            <BuyModal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                listing={selectedListing}
                onConfirm={handleConfirmPurchase}
            />
        </div>
    );
};

export default Marketplace;
