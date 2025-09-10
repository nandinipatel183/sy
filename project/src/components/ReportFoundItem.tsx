import React, { useState } from 'react';
import { Upload, Camera, Mic, MapPin, User, Calendar, Tag } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import Header from './Header';

const ReportFoundItem: React.FC = () => {
	const { t } = useLanguage();
	const [formData, setFormData] = useState({
		itemType: '',
		itemDescription: '',
		foundLocation: '',
		foundTime: '',
		reporterName: '',
		reporterPhone: ''
	});
	const [photos, setPhotos] = useState<File[]>([]);
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleInputChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
	) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value
		});
	};

	const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files) {
			setPhotos(Array.from(e.target.files));
		}
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsSubmitting(true);
		await new Promise(resolve => setTimeout(resolve, 2000));
		alert('Found item report submitted successfully! Our AI system will try to match it with lost item reports.');
		setIsSubmitting(false);
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-amber-50">
			<Header />
			<div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				<div className="bg-white rounded-2xl shadow-lg">
					{/* Header */}
					<div className="bg-gradient-to-r from-yellow-600 to-amber-500 rounded-t-2xl p-6 text-white">
						<h1 className="text-3xl font-bold mb-2">{t('reportFoundItem') || "Report Found Item"}</h1>
						<p className="text-yellow-100">Provide details about the item you found to help match it with lost item reports</p>
					</div>

					<form onSubmit={handleSubmit} className="p-6 space-y-8">
						{/* Found Information */}
						<div className="bg-orange-50 rounded-xl p-6">
							<h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
								<MapPin className="h-5 w-5 mr-2 text-orange-600" />
								Found Location & Time
							</h2>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-2">Found Location *</label>
									<input
										type="text"
										name="foundLocation"
										value={formData.foundLocation}
										onChange={handleInputChange}
										className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
										placeholder="Near park, bus stop, etc."
										required
									/>
								</div>
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-2">Found Date & Time *</label>
									<input
										type="datetime-local"
										name="foundTime"
										value={formData.foundTime}
										onChange={handleInputChange}
										className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
										required
									/>
								</div>
							</div>
						</div>

						{/* Item Description */}
						<div className="bg-yellow-50 rounded-xl p-6">
							<h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
								<Tag className="h-5 w-5 mr-2 text-yellow-600" />
								Item Description
							</h2>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-2">Type of Item *</label>
									<input
										type="text"
										name="itemType"
										value={formData.itemType}
										onChange={handleInputChange}
										className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
										placeholder="Wallet, bag, phone, jewelry, etc."
										required
									/>
								</div>
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
									<textarea
										name="itemDescription"
										value={formData.itemDescription}
										onChange={handleInputChange}
										rows={3}
										className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
										placeholder="Color, brand, special marks, contents, etc."
										required
									/>
								</div>
							</div>
						</div>

						{/* Media Upload */}
						<div className="bg-amber-50 rounded-xl p-6">
							<h2 className="text-xl font-bold text-gray-900 mb-4">Photo (if available)</h2>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-2">Upload Photos *</label>
									<div className="border-2 border-dashed border-amber-300 rounded-lg p-6 text-center">
										<Camera className="h-12 w-12 text-amber-400 mx-auto mb-4" />
										<input
											type="file"
											accept="image/*"
											multiple
											onChange={handlePhotoUpload}
											className="hidden"
											id="photo-upload"
											required
										/>
										<label htmlFor="photo-upload" className="cursor-pointer text-amber-600 hover:text-amber-500">
											Click to upload photos
										</label>
										{photos.length > 0 && (
											<p className="text-sm text-green-600 mt-2">{photos.length} photo(s) selected</p>
										)}
									</div>
								</div>
							</div>
						</div>

						{/* Reporter Contact */}
						<div className="bg-orange-50 rounded-xl p-6">
							<h2 className="text-xl font-bold text-gray-900 mb-4">Your Contact Information</h2>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-2">Your Name *</label>
									<input
										type="text"
										name="reporterName"
										value={formData.reporterName}
										onChange={handleInputChange}
										className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
										placeholder="Enter your name"
										required
									/>
								</div>
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
									<input
										type="tel"
										name="reporterPhone"
										value={formData.reporterPhone}
										onChange={handleInputChange}
										className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
										placeholder="+91 9876543210"
										required
									/>
								</div>
							</div>
						</div>

						{/* Submit */}
						<div className="flex justify-center">
							<button
								type="submit"
								disabled={isSubmitting}
								className="bg-gradient-to-r from-yellow-600 to-amber-500 text-white px-12 py-4 rounded-xl text-lg font-semibold hover:from-yellow-700 hover:to-amber-600 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
							>
								{isSubmitting ? (
									<div className="flex items-center space-x-2">
										<div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
										<span>Submitting Report...</span>
									</div>
								) : (
									<>Submit Found Item Report</>
								)}
							</button>
						</div>
					</form>
				</div>
			</div>
		</div>
	);
};

export default ReportFoundItem;
