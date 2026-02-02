"use client";

import ContactSkeleton from "@/components/Loading/admin/ContactSkeleton";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ContactData } from "@/types/constact";
import { axiosAuthInstance, axiosInstance } from "@/utils/axiosinstance"; // Use your axios instance
import { zodResolver } from "@hookform/resolvers/zod";
import { Phone, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";

/* ---------------- Zod Schema ---------------- */
const contactSchema = z.object({
  phoneNumber: z.string().min(5, "Phone is required"),
  facebookLink: z
    .string()
    .url("Enter a valid URL")
    .nonempty("Facebook link is required"),
  tiktokLink: z
    .string()
    .url("Enter a valid URL")
    .nonempty("TikTok link is required"),
  instaLink: z
    .string()
    .url("Enter a valid URL")
    .nonempty("Instagram link is required"),
  location: z
    .string()
    .url("Enter a valid URL")
    .nonempty("Location is required"),
  email: z.email("Enter a valid email").nonempty("Location is required"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const AdminContactPage: React.FC = () => {
  const [contacts, setContacts] = useState<ContactData[]>([]);
  const [editing, setEditing] = useState<ContactData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingForm, setLoadingForm] = useState(false);
  // Delete dialog state
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<number | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  /* ---------------- FETCH CONTACTS ---------------- */
  const fetchContacts = () => {
    axiosInstance
      .get("/api/contact")
      .then(res => {
        setContacts(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  /* ---------------- ADD / EDIT ---------------- */
  const openAddModal = () => {
    reset({
      phoneNumber: "",
      facebookLink: "",
      tiktokLink: "",
      instaLink: "",
      location: "",
    });
    setEditing(null);
    setIsModalOpen(true);
  };

  const openEditModal = (contact: ContactData) => {
    setEditing(contact);
    reset(contact);
    setIsModalOpen(true);
  };

  const onSubmit: SubmitHandler<ContactFormValues> = data => {
    setLoadingForm(true);
    if (editing) {
      axiosAuthInstance
        .post(`/api/admin/contact/${editing.id}`, data)
        .then(() => {
          fetchContacts();
          toast.dismiss();
          toast.success("Contact Updated Successfully!");
        })
        .catch(err => {
          console.error(err);
          toast.dismiss();
          toast.error("Failed to Update!");
        })
        .finally(() => {
          setIsModalOpen(false);
          setEditing(null);
          setLoadingForm(false);
        });
    } else {
      axiosAuthInstance
        .post("/api/admin/contact", data)
        .then(() => {
          fetchContacts();
          toast.dismiss();
          toast.success("Contact added Successfully!");
        })
        .catch(err => {
          console.error(err);
          toast.dismiss();
          toast.error("Failed to add contact!!");
        })
        .finally(() => {
          setIsModalOpen(false);
          setLoadingForm(false);
        });
    }
  };

  /* ---------------- DELETE ---------------- */
  const confirmDelete = (id: number) => {
    setSelectedDeleteId(id);
    setDeleteDialogOpen(true);
  };

  const handleDelete = () => {
    if (!selectedDeleteId) return;
    axiosAuthInstance
      .delete(`/api/admin/contact/${selectedDeleteId}`)
      .then(() => fetchContacts())
      .catch(err => console.error(err))
      .finally(() => setDeleteDialogOpen(false));
  };

  return (
    <div className="px-2 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-h3 font-bold text-primary">Manage Contacts</h1>
        <Button onClick={openAddModal} className="flex gap-2 ">
          <Phone /> Add Contact
        </Button>
      </div>

      {/* Contact List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          Array.from({ length: 3 }).map((_, index) => (
            <ContactSkeleton key={index} />
          ))
        ) : contacts.length > 0 ? (
          contacts.map(contact => (
            <div
              key={contact.id}
              className="bg-white rounded-xl shadow-md p-4 flex flex-col"
            >
              <p className="">
                <strong>Phone:</strong> {contact.phoneNumber}
              </p>
              <p className="">
                <strong>e-mail:</strong> {contact.email}
              </p>
              <p className="text-blue-600 underline">
                <a
                  href={contact.facebookLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={contact.facebookLink}
                >
                  Facebook
                </a>
              </p>
              <p className="text-blue-600 underline">
                <a
                  href={contact.tiktokLink}
                  rel="noopener noreferrer"
                  title={contact.tiktokLink}
                  target="_blank"
                >
                  TikTok
                </a>
              </p>
              <p className="text-blue-600 underline">
                <a
                  href={contact.instaLink}
                  rel="noopener noreferrer"
                  title={contact.instaLink}
                  target="_blank"
                >
                  Instagram
                </a>
              </p>
              <p className="text-blue-600 underline">
                <a
                  href={contact.location}
                  rel="noopener noreferrer"
                  title={contact.location}
                  target="_blank"
                >
                  Location
                </a>
              </p>
              <div className="flex gap-2 mt-4">
                <Button size="sm" onClick={() => openEditModal(contact)}>
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => confirmDelete(contact.id)}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))
        ) : (
          <p>No contacts available. Please add a contact.</p>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md overflow-y-auto max-h-[500px] scrollbar-thin">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Contact" : "Add Contact"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-2">
            <div>
              <Input
                disabled={loadingForm}
                {...register("phoneNumber")}
                placeholder="Phone Number"
              />
              {errors.phoneNumber && (
                <p className="text-red-500 text-sm">
                  {errors.phoneNumber.message}
                </p>
              )}
            </div>
            <div>
              <Input
                disabled={loadingForm}
                {...register("email")}
                placeholder="Write an email"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>
            <div>
              <Input
                disabled={loadingForm}
                {...register("facebookLink")}
                placeholder="Facebook Link"
              />
              {errors.facebookLink && (
                <p className="text-red-500 text-sm">
                  {errors.facebookLink.message}
                </p>
              )}
            </div>
            <div>
              <Input
                disabled={loadingForm}
                {...register("tiktokLink")}
                placeholder="TikTok Link"
              />
              {errors.tiktokLink && (
                <p className="text-red-500 text-sm">
                  {errors.tiktokLink.message}
                </p>
              )}
            </div>
            <div>
              <Input
                disabled={loadingForm}
                {...register("instaLink")}
                placeholder="Instagram Link"
              />
              {errors.instaLink && (
                <p className="text-red-500 text-sm">
                  {errors.instaLink.message}
                </p>
              )}
            </div>

            <div>
              <Input
                disabled={loadingForm}
                {...register("location")}
                placeholder="Map Location Link"
              />
              {errors.location && (
                <p className="text-red-500 text-sm">
                  {errors.location.message}
                </p>
              )}
            </div>

            <DialogFooter className="flex gap-4 mt-4 justify-start">
              <Button
                type="submit"
                className="bg-primary hover:bg-primary/90 flex items-center gap-1 justify-center"
                disabled={loadingForm} // disable while loading
              >
                {loadingForm ? (
                  <span className="flex items-center gap-1">
                    <Save className="animate-spin" />
                    {editing ? "Updating..." : "Saving..."}
                  </span>
                ) : editing ? (
                  <span className="flex items-center gap-1">
                    <Save />
                    Update
                  </span>
                ) : (
                  <span className="flex items-center gap-1">
                    <Save />
                    Save
                  </span>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Modal */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
            <p>
              Are you sure you want to delete this contact? This action cannot
              be undone.
            </p>
          </DialogHeader>
          <DialogFooter className="flex justify-end gap-2 mt-4">
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminContactPage;
