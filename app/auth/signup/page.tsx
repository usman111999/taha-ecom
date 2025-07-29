"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, Upload, ShoppingBag } from "lucide-react";
import toast from "react-hot-toast";
import Image from "next/image";

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    username: "",
    storeName: "",
    transactionPin: "",
    referralCode: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [idImageFront, setIdImageFront] = useState<File | null>(null);
  const [idImageBack, setIdImageBack] = useState<File | null>(null);
  const [previewUrlFront, setPreviewUrlFront] = useState<string>("");
  const [previewUrlBack, setPreviewUrlBack] = useState<string>("");

  const router = useRouter();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "front" | "back"
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size and type
      const maxSize = 5 * 1024 * 1024; // 5MB
      const allowedTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
      ];

      if (file.size > maxSize) {
        toast.error("Image size must be less than 5MB");
        return;
      }

      if (!allowedTypes.includes(file.type)) {
        toast.error("Only JPEG, PNG, and WebP images are allowed");
        return;
      }

      if (type === "front") {
        setIdImageFront(file);
        const url = URL.createObjectURL(file);
        setPreviewUrlFront(url);
      } else {
        setIdImageBack(file);
        const url = URL.createObjectURL(file);
        setPreviewUrlBack(url);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (!idImageFront || !idImageBack) {
      toast.error("Please upload both front and back images of your ID");
      return;
    }

    setIsLoading(true);

    try {
      // Create FormData for file upload
      const formDataToSend = new FormData();
      formDataToSend.append("email", formData.email);
      formDataToSend.append("password", formData.password);
      formDataToSend.append("username", formData.username);
      formDataToSend.append("storeName", formData.storeName);
      formDataToSend.append("transactionPin", formData.transactionPin);
      formDataToSend.append("referralCode", formData.referralCode);
      formDataToSend.append("idImageFront", idImageFront);
      formDataToSend.append("idImageBack", idImageBack);

      const response = await fetch("/api/auth/signup", {
        method: "POST",
        body: formDataToSend,
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(
          "Registration successful! Please wait for admin verification."
        );
        router.push("/auth/signin");
      } else {
        toast.error(data.message || "Registration failed");
      }
    } catch (error) {
      toast.error(
        (error as Error)?.message || "An error occurred during registration"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md"
      >
        <div className="card p-8 shadow-2xl">
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <ShoppingBag className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Join as Seller
            </h1>
            <p className="text-muted-foreground">
              Create your seller account and start earning
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="storeName"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Store Name
              </label>
              <input
                id="storeName"
                name="storeName"
                type="text"
                value={formData.storeName}
                onChange={handleInputChange}
                required
                className="input w-full px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter your store name"
              />
            </div>

            <div>
              <label
                htmlFor="username"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                value={formData.username}
                onChange={handleInputChange}
                required
                className="input w-full px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter your username"
              />
              <p className="text-xs text-muted-foreground mt-1">
                This will be your unique identifier on the platform
              </p>
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="input w-full px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  className="input w-full px-4 py-3 pr-12 focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Confirm Password
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                  className="input w-full px-4 py-3 pr-12 focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="transactionPin"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Transaction PIN
              </label>
              <input
                id="transactionPin"
                name="transactionPin"
                type="text"
                value={formData.transactionPin}
                onChange={handleInputChange}
                required
                maxLength={4}
                className="input w-full px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter 4-digit PIN"
              />
            </div>

            <div>
              <label
                htmlFor="referralCode"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Referral Code
              </label>
              <input
                id="referralCode"
                name="referralCode"
                type="text"
                value={formData.referralCode}
                onChange={handleInputChange}
                required
                maxLength={6}
                className="input w-full px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter 6-digit referral code"
              />
              <p className="text-xs text-muted-foreground mt-1">
                You need a valid referral code to register as a seller
              </p>
            </div>

            {/* Identity Verification Section */}
            <div className="space-y-4">
              <div className="border-t border-border pt-6">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-sm"></div>
                  </div>
                  Identity Verification
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Please upload clear images of both sides of your
                  government-issued ID for verification
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Front ID Image */}
                <div>
                  <label
                    htmlFor="idImageFront"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Front Side of ID
                  </label>
                  <div className="relative">
                    <input
                      id="idImageFront"
                      name="idImageFront"
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageChange(e, "front")}
                      required
                      className="hidden"
                    />
                    <label
                      htmlFor="idImageFront"
                      className="flex items-center justify-center w-full h-40 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary transition-colors"
                    >
                      {previewUrlFront ? (
                        <div className="relative w-full h-full">
                          <Image
                            src={previewUrlFront}
                            alt="ID Front Preview"
                            layout="fill"
                            objectFit="cover"
                            className="rounded-lg"
                          />
                          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity rounded-lg">
                            <Upload className="w-6 h-6 text-white" />
                          </div>
                        </div>
                      ) : (
                        <div className="text-center">
                          <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground">
                            Front side
                          </p>
                        </div>
                      )}
                    </label>
                  </div>
                </div>

                {/* Back ID Image */}
                <div>
                  <label
                    htmlFor="idImageBack"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Back Side of ID
                  </label>
                  <div className="relative">
                    <input
                      id="idImageBack"
                      name="idImageBack"
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageChange(e, "back")}
                      required
                      className="hidden"
                    />
                    <label
                      htmlFor="idImageBack"
                      className="flex items-center justify-center w-full h-40 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary transition-colors"
                    >
                      {previewUrlBack ? (
                        <div className="relative w-full h-full">
                          <Image
                            src={previewUrlBack}
                            alt="ID Back Preview"
                            layout="fill"
                            objectFit="cover"
                            className="rounded-lg"
                          />
                          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity rounded-lg">
                            <Upload className="w-6 h-6 text-white" />
                          </div>
                        </div>
                      ) : (
                        <div className="text-center">
                          <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground">
                            Back side
                          </p>
                        </div>
                      )}
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary py-3 px-4 font-medium focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  Creating account...
                </div>
              ) : (
                "Create Account"
              )}
            </motion.button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <motion.button
                onClick={() => router.push("/auth/signin")}
                className="text-primary hover:text-primary/80 font-medium transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Sign in here
              </motion.button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
