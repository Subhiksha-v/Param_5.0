import { useState, useEffect } from 'react';
import { Edit3, X, Save, User, Mail as MailIcon, Phone, MapPin, Building2, Briefcase, CreditCard } from 'lucide-react';
import paramSdk from '@/sdk/sdk';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Label } from '@/components/ui/label';

function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const userID = paramSdk.getUserID();
        const res = await paramSdk.getProfile(userID);
        if (res.success) setProfile(res.data);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleEdit = () => {
    setForm({
      legalName: profile?.user?.P_LegalName || '',
      email: profile?.user?.P_Email || profile?.org?.Contact?.C_Email || '',
      phone: profile?.user?.P_PhoneNumber || profile?.org?.Contact?.C_Telephone || '',
      organization: profile?.org?.Contact?.C_Organization || '',
      paramId: profile?.org?.Contact?.C_Identifier || '',
      penId: profile?.org?.Contact?.C_PenID || '',
      taxId: profile?.org?.Contact?.C_TaxID || '',
      department: profile?.org?.Contact?.C_Department || '',
      streetAddress: profile?.org?.Contact?.C_StreetAddress || '',
      city: profile?.org?.Contact?.C_City || '',
      region: profile?.org?.Contact?.C_Region || '',
      postalCode: profile?.org?.Contact?.C_PostalCode || '',
      country: profile?.org?.Contact?.C_Country || '',
    });
    setEditing(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    console.log('Saving:', form);
    setEditing(false);
  };

  if (loading) {
    return <div className="flex items-center justify-center py-12 text-slate-500 text-sm">Loading...</div>;
  }

  return (
    <>
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Profile</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your personal information and preferences</p>
        </div>
        {!editing && (
          <Button size="sm" onClick={handleEdit} className="gap-2 bg-blue-900 hover:bg-blue-800 text-white">
            <Edit3 className="h-3.5 w-3.5" />
            Edit Profile
          </Button>
        )}
      </div>

      {/* Profile Header Card */}
      <Card className="mb-6">
        <div className="p-6">
          <div className="flex items-center gap-5">
            <Avatar className="h-14 w-14 ring-4 ring-blue-100">
              <AvatarFallback className="bg-blue-200 text-blue-900 text-xl font-semibold">
                {(editing ? form.legalName : profile?.user?.P_LegalName || 'U')?.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-2xl font-semibold text-slate-900">
                {editing ? form.legalName : profile?.user?.P_LegalName || 'User'}
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                {editing ? form.organization : profile?.org?.Contact?.C_Organization || 'No Organization'}
              </p>
            </div>
          </div>
        </div>
      </Card>

      <form onSubmit={handleSave}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Contact Information Card */}
          <Card>
            <div className="p-4">
              <div className="flex items-center gap-2.5 mb-4">
                <User className="h-6 w-6 text-slate-600" />
                <div>
                  <h3 className="text-base font-semibold text-slate-900">Contact Information</h3>
                  <p className="text-sm text-slate-500">Your personal contact details</p>
                </div>
              </div>

              {editing ? (
                <div className="space-y-3">
                  <div>
                    <Label className="text-base font-semibold text-slate-600">Full Name</Label>
                    <Input value={form.legalName} onChange={e => setForm({...form, legalName: e.target.value})} placeholder="Enter full name" className="mt-2 text-base" />
                  </div>
                  <div>
                    <Label className="text-base font-semibold text-slate-600">Email</Label>
                    <Input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="Email address" className="mt-2 text-base" />
                  </div>
                  <div>
                    <Label className="text-base font-semibold text-slate-600">Phone</Label>
                    <Input type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="Phone number" className="mt-2 text-base" />
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <User className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm text-slate-500">Full Name</p>
                      <p className="text-sm font-medium text-slate-900 mt-0.5">{profile?.user?.P_LegalName || '-'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MailIcon className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm text-slate-500">Email</p>
                      <p className="text-sm font-medium text-slate-900 mt-0.5">{profile?.user?.P_Email || profile?.org?.Contact?.C_Email || '-'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm text-slate-500">Phone</p>
                      <p className="text-sm font-medium text-slate-900 mt-0.5">{profile?.user?.P_PhoneNumber || profile?.org?.Contact?.C_Telephone || '-'}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Organization Card */}
          <Card>
            <div className="p-4">
              <div className="flex items-center gap-2.5 mb-4">
                <Building2 className="h-6 w-6 text-slate-600" />
                <div>
                  <h3 className="text-base font-semibold text-slate-900">Organization</h3>
                  <p className="text-sm text-slate-500">Your company details</p>
                </div>
              </div>

              {editing ? (
                <div className="space-y-3">
                  <div>
                    <Label className="text-base font-semibold text-slate-600">Organization</Label>
                    <Input value={form.organization} onChange={e => setForm({...form, organization: e.target.value})} placeholder="Organization name" className="mt-2 text-base" />
                  </div>
                  <div>
                    <Label className="text-base font-semibold text-slate-600">Department</Label>
                    <Input value={form.department} onChange={e => setForm({...form, department: e.target.value})} placeholder="Department" className="mt-2 text-base" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-base font-semibold text-slate-600">Param ID</Label>
                      <Input value={form.paramId} onChange={e => setForm({...form, paramId: e.target.value})} placeholder="Param ID" className="mt-2 text-base" />
                    </div>
                    <div>
                      <Label className="text-base font-semibold text-slate-600">PEN ID</Label>
                      <Input value={form.penId} onChange={e => setForm({...form, penId: e.target.value})} placeholder="PEN ID" className="mt-2 text-base" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Building2 className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm text-slate-500">Organization</p>
                      <p className="text-sm font-medium text-slate-900 mt-0.5">{profile?.org?.Contact?.C_Organization || '-'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Briefcase className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm text-slate-500">Department</p>
                      <p className="text-sm font-medium text-slate-900 mt-0.5">{profile?.org?.Contact?.C_Department || '-'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CreditCard className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm text-slate-500">Param ID</p>
                      <p className="text-sm font-medium text-slate-900 mt-0.5">{profile?.org?.Contact?.C_Identifier || '-'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CreditCard className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm text-slate-500">PEN ID</p>
                      <p className="text-sm font-medium text-slate-900 mt-0.5">{profile?.org?.Contact?.C_PenID || '-'}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Address Card - Full Width */}
          <Card>
            <div className="p-4">
              <div className="flex items-center gap-2.5 mb-4">
                <MapPin className="h-6 w-6 text-slate-600" />
                <div>
                  <h3 className="text-base font-semibold text-slate-900">Address</h3>
                  <p className="text-sm text-slate-500">Your location details</p>
                </div>
              </div>

              {editing ? (
                <div className="space-y-3">
                  <div>
                    <Label className="text-base font-semibold text-slate-600">Street Address</Label>
                    <Input value={form.streetAddress} onChange={e => setForm({...form, streetAddress: e.target.value})} placeholder="Street Address" className="mt-2 text-base" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-base font-semibold text-slate-600">City</Label>
                      <Input value={form.city} onChange={e => setForm({...form, city: e.target.value})} placeholder="City" className="mt-2 text-base" />
                    </div>
                    <div>
                      <Label className="text-base font-semibold text-slate-600">State/Region</Label>
                      <Input value={form.region} onChange={e => setForm({...form, region: e.target.value})} placeholder="State/Region" className="mt-2 text-base" />
                    </div>
                    <div>
                      <Label className="text-base font-semibold text-slate-600">Postal Code</Label>
                      <Input value={form.postalCode} onChange={e => setForm({...form, postalCode: e.target.value})} placeholder="Postal Code" className="mt-2 text-base" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm text-slate-500">Full Address</p>
                    <p className="text-sm font-medium text-slate-900 mt-0.5">
                      {[profile?.org?.Contact?.C_StreetAddress, profile?.org?.Contact?.C_City, profile?.org?.Contact?.C_Region, profile?.org?.Contact?.C_PostalCode, profile?.org?.Contact?.C_Country].filter(Boolean).join(', ') || '-'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Actions */}
        {editing && (
          <div className="mt-6 flex items-center justify-end gap-3">
            <Button type="button" variant="outline" size="sm" onClick={() => setEditing(false)} className="gap-2">
              <X className="h-4 w-4" />
              Cancel
            </Button>
            <Button type="submit" size="sm" className="gap-2 bg-slate-900 hover:bg-slate-800">
              <Save className="h-4 w-4" />
              Save Changes
            </Button>
          </div>
        )}
      </form>
    </>
  );
}

export default ProfilePage;
