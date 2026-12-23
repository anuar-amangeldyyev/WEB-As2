let profiles = [
    {
        id: 1,
        name: "John Doe",
        email: "jod@gmail.com",
        title: "Software Engineer",
        biography: "Experienced software developer."
    },
    {
        id: 2,
        name: "Jane Doe",
        email: "jad@gmail.com",
        title: "Web Developer",
        biography: "Passionate about web technologies."
    }
];

const getAllProfiles = () => {
    return profiles;
};

const getProfileById = (id) => {
    return profiles.find(profile => profile.id === id);
};

const createProfile = (profileData) => {
    let id = 1;

    while (profiles.some(profile => profile.id === id)) {
        id++;
    }

    const newProfile = { id, ...profileData };
    profiles.push(newProfile);

    return newProfile;
};

const updateProfile = (id, profileData) => {
    const index = profiles.findIndex(profile => profile.id === id);

    if (index === -1) {
        return null;
    }

    profiles[index] = {
        id: id,
        ...profileData
    };

    return profiles[index];
};

const deleteProfile = (id) => {
    const index = profiles.findIndex(profile => profile.id === id);

    if (index === -1) {
        return null;
    }

    const deletedProfile = profiles.splice(index, 1)[0];

    return deletedProfile;
};

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};