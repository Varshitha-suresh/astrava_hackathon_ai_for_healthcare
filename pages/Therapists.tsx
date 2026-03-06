import React from 'react';
import { MYSORE_THERAPISTS } from '../constants';
import { Phone, MapPin, ExternalLink, Stethoscope, Navigation } from 'lucide-react';
import { Button } from '../components/Button';

export const Therapists: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Therapists in Mysore</h1>
        <p className="text-gray-600 mt-2">Verified mental health professionals and support centers near you. Click 'Get Directions' for live navigation.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MYSORE_THERAPISTS.map((therapist) => (
          <div key={therapist.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
            <div className="h-48 overflow-hidden relative group">
              <img 
                src={therapist.imageUrl} 
                alt={therapist.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-0 right-0 bg-teal-500 text-white text-xs px-2 py-1 m-2 rounded shadow-sm">
                Verified
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                 <p className="text-white text-sm font-medium flex items-center gap-1">
                    <MapPin size={14} /> Mysore, Karnataka
                 </p>
              </div>
            </div>
            
            <div className="p-5 flex-1 flex flex-col">
              <h3 className="text-lg font-bold text-gray-900 mb-1">{therapist.name}</h3>
              <p className="text-teal-600 font-medium text-sm mb-4 flex items-center gap-1">
                <Stethoscope size={14} /> {therapist.specialty}
              </p>
              
              <div className="space-y-3 text-sm text-gray-600 mb-6 flex-1">
                <div className="flex items-start gap-3">
                  <div className="bg-gray-100 p-1.5 rounded-full shrink-0">
                    <MapPin size={14} className="text-gray-600" />
                  </div>
                  <span>
                    <span className="font-semibold text-gray-900">{therapist.hospital}</span>
                    <br/>{therapist.address}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                   <div className="bg-gray-100 p-1.5 rounded-full shrink-0">
                     <Phone size={14} className="text-gray-600" />
                   </div>
                   <span>{therapist.phone}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-auto">
                <Button 
                   variant="outline" 
                   fullWidth 
                   onClick={() => window.open(`tel:${therapist.phone}`)}
                   className="text-sm"
                >
                  <Phone size={14} className="mr-2"/> Call
                </Button>
                <Button 
                   variant="primary" 
                   fullWidth 
                   className="text-sm"
                   onClick={() => window.open(therapist.mapUrl, '_blank')}
                >
                  <Navigation size={14} className="mr-2"/> Get Directions
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};