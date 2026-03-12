"use client";

import React, { useState } from "react";
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Loader2 } from 'lucide-react';
import { AuthModal } from './AuthModal';
import { addProduct } from "@/app/actions";
import { toast } from "sonner";

const AddProductForm = ({ user }) => {
    const[url, setUrl]= useState("");
    const [loading, setloading] = useState(false);
    const [showAuthModal, setShowAuthModal] = useState(false);

    const handleSubmit= async (e) => {
        e.preventDefault();

        if(!user) {
            setShowAuthModal(true);
            return;
        }
        setloading(true);
        const formData = new FormData();
        formData.append("url", url);

        const result = await addProduct(formData)

        if (result.error){
            toast.error(result.error);
        } else {
            toast.success(result.message || "Product tracked successfully!");
            setUrl("");
        }
        setloading(false);

    };

    return (
        <>
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-2">
                <Input 
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste Product URL (Amazon, Walmart, etc.)"
                className="h-12 text-base"
                required
                disabled={loading}
                />

                <Button 
                className="bg-blue-400 hover:bg-pink-200 h-10 sm:h-12 px-8 whitespace-nowrap"
                type="submit"
                disabled={loading}
>
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Adding...
                      </>
                    ) : (
                        "Track Price"
                    )}
                </Button>
            </div>
        </form>

    {/* Auth Modal */}
    <AuthModal
            isOpen={showAuthModal}
            onClose={() => setShowAuthModal(false)}
          />

    </>
    );
};

export default AddProductForm;  