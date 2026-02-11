import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import paramSdk from '@/sdk/sdk';
import { ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

function LoginPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState('send-otp');
  const [formData, setFormData] = useState({ email: '', otp: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [resendTimer, setResendTimer] = useState(0);
  const [emailDisplay, setEmailDisplay] = useState('');

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    try {
      const response = await paramSdk.sendOtp(formData.email);
      if (response.success) {
        setSuccess('OTP sent successfully');
        setEmailDisplay(formData.email);
        setStep('verify-otp');
        startResendTimer();
      } else {
        setError(response.message || 'Failed to send OTP');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.otp || formData.otp.length < 1) {
      setError('Please enter a valid OTP');
      return;
    }

    setIsLoading(true);
    try {
      const response = await paramSdk.verifyOtp(emailDisplay, formData.otp);
      if (response.success) {
        setSuccess('Login successful');
        setTimeout(() => navigate('/dashboard'), 1000);
      } else {
        setError(response.message || 'Failed to verify OTP');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const startResendTimer = () => {
    setResendTimer(30);
    const timer = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-12 mb-2">
            <img src="/src/components/svgIcons/param Logo.svg" alt="Param" className="w-full h-full" />
          </div>
          <h1 className="text-2xl font-semibold text-slate-900 mb-2">Welcome to ParamNetwork</h1>
          <p className="text-slate-500 text-sm">Sign in with your email to continue</p>
        </div>

        {/* Card */}
        <Card className="shadow-sm">
          <CardContent className="p-8">
            {step === 'send-otp' ? (
              <>
                <h2 className="text-xl font-semibold text-slate-900 mb-1">Sign In</h2>
                <p className="text-slate-500 text-sm mb-6">Enter your email to receive a verification code</p>

                <form onSubmit={handleSendOtp} className="space-y-4">
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    autoFocus
                  />

                  {error && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm text-red-600">{error}</p>
                    </div>
                  )}

                  {success && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                      <p className="text-sm text-emerald-600">{success}</p>
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={isLoading || !formData.email}
                    className="w-full"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending OTP...
                      </>
                    ) : (
                      <>
                        Continue
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              </>
            ) : (
              <>
                <button
                  onClick={() => setStep('send-otp')}
                  className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors mb-5 text-sm font-medium"
                >
                  <ArrowRight className="h-4 w-4 rotate-180" />
                  Back
                </button>

                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-slate-900 mb-1">Verify OTP</h2>
                  <p className="text-slate-500 text-sm">
                    Enter the code sent to <span className="font-medium text-slate-900">{emailDisplay}</span>
                  </p>
                </div>

                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <Input
                    type="text"
                    placeholder="Enter your code"
                    value={formData.otp}
                    onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                    maxLength={8}
                    className="text-center text-lg tracking-wider"
                    autoFocus
                  />

                  {error && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm text-red-600">{error}</p>
                    </div>
                  )}

                  {success && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                      <p className="text-sm text-emerald-600">{success}</p>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <Button
                      type="submit"
                      disabled={isLoading || !formData.otp}
                      className="flex-1"
                    >
                      {isLoading ? (
                        <span className="flex items-center justify-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Verifying...
                        </span>
                      ) : (
                        'Verify'
                      )}
                    </Button>
                  </div>

                  <div className="text-center pt-2">
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      disabled={resendTimer > 0 || isLoading}
                      className="text-sm text-slate-500 hover:text-slate-900 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors font-medium"
                    >
                      {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Didn't receive code? Resend"}
                    </button>
                  </div>
                </form>
              </>
            )}
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-slate-400 text-xs mt-6">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
