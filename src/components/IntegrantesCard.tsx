// src/components/IntegrantesCard.tsx

import React from 'react';

const LinkedInIcon = () => (
  <svg className="w-5 h-5 text-gray-500 hover:text-hc-blue transition-colors" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.131-4 0v5.604h-3v-11h3v1.745c1.13-1.666 4-3.61 4-1.258v10.513z"/></svg>
);
const GitHubIcon = () => (
  <svg className="w-5 h-5 text-gray-500 hover:text-hc-blue transition-colors" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.419 2.865 8.169 6.836 9.49.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.7zM9.5 19.3c-2.8.6-3.414-1.35-3.414-1.35-.454-1.157-1.11-1.465-1.11-1.465-.907-.62.068-.607.068-.607 1.002.07 1.53.514 1.53.514.89 1.53 2.34.98 2.91.75.09-.58.35-1.09.636-1.34-2.22-.25-4.55-1.11-4.55-4.93 0-1.09.39-1.98.98-2.67-.1-.25-.42-1.26.09-2.63 0 0 .79-.27 2.58 1.02.75-.2 1.54-.3 2.34-.3s1.59.1 2.34.3c1.79-1.29 2.58-1.02 2.58-1.02.5 1.37.18 2.38.09 2.63.59.69.98 1.58.98 2.67 0 3.83-2.33 4.68-4.55 4.93.36.3.68.89.68 1.77 0 1.28-.01 2.31-.01 2.63 0 .26.18.57.69.47A10.05 10.05 0 0022 12c0-5.523-4.477-10-10-10z" clipRule="evenodd"/></svg>
);
const EmailIcon = () => (
  <svg className="w-5 h-5 text-gray-500 hover:text-hc-blue transition-colors" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M22.007 3.007h-20.014c-1.103 0-1.993.89-1.993 1.993v14.012c0 1.103.89 1.993 1.993 1.993h20.014c1.103 0 1.993-.89 1.993-1.993v-14.012c0-1.103-.89-1.993-1.993-1.993zm-10.007 7.558l-8.007-6.558h16.014l-8.007 6.558zm8.007 8.435h-16.014v-10.748l8.007 6.558 8.007-6.558v10.748z"/></svg>
);

interface IntegrantesCardProps {
  photoUrl: string;
  name: string;
  rm: string;
  role: string;
  description: string;
  linkedinUrl: string;
  githubUrl: string;
  email: string;
}

const IntegrantesCard: React.FC<IntegrantesCardProps> = ({
  photoUrl,
  name,
  rm,
  role,
  description,
  linkedinUrl,
  githubUrl,
  email,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
      <div className="bg-hc-blue h-24 rounded-t-xl"></div>
      <div className="flex flex-col items-center px-6 pb-6 -mt-16">
        <img 
          src={photoUrl || 'https://placehold.co/96x96/e2e8f0/333333?text=Foto'} 
          alt={`Foto de ${name}`} 
          className="w-24 h-24 object-cover rounded-full border-4 border-white shadow-md"
        />
        <div className="text-center mt-4">
          <h3 className="text-xl font-bold text-gray-800">{name}</h3>
          <p className="text-sm text-gray-500 mb-3">{role} ({rm})</p>
          <p className="text-sm text-gray-600 mb-4 leading-relaxed">
            {description}
          </p>
        </div>
        <div className="flex space-x-4 mt-auto">
          {email && (
            <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`} target="_blank" rel="noopener noreferrer" aria-label={`E-mail de ${name}`} title="E-mail">
              <EmailIcon />
            </a>
          )}
          {linkedinUrl && (
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn de ${name}`} title="LinkedIn">
              <LinkedInIcon />
            </a>
          )}
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`GitHub de ${name}`} title="GitHub">
              <GitHubIcon />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default IntegrantesCard;
