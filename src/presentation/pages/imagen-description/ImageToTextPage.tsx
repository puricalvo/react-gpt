import { useState } from 'react';
import { GptMessage, MyMessage, TypingLoader, TextMessageBoxFile } from '../../components';
import { imageToTextUseCase } from '../../../core/use-cases';

interface Message {
  text: string;
  isGpt: boolean;
  imageUrl?: string; // <-- agregamos esta propiedad para la imagen
}

export const ImageToTextPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (text: string, imageFile: File) => {
    setIsLoading(true);

    // Crear URL temporal para previsualizar la imagen
    const imageUrl = URL.createObjectURL(imageFile);

    // Agregar mensaje del usuario con la imagen
    setMessages(prev => [...prev, { text, isGpt: false, imageUrl }]);

    const resp = await imageToTextUseCase(imageFile, text);

    setIsLoading(false);

    if (!resp) return;

    setMessages(prev => [
      ...prev,
      {
        text: `### 📸 Descripción de la imagen\n${resp.msg}`,
        isGpt: true
      }
    ]);
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">

          <GptMessage text="Hola 👋, sube una imagen y te diré lo que veo en ella." />

          {messages.map((msg, i) => (
            <div key={i} className="col-span-12">
              {msg.isGpt ? (
                <GptMessage text={msg.text} />
              ) : (
                <>
                  {msg.imageUrl && (
                    <img
                      src={msg.imageUrl}
                      alt="Imagen subida"
                      className="w-full max-w-xs rounded-md mb-2"
                    />
                  )}
                  <MyMessage text={msg.text || 'Procesa esta imagen'} />
                </>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="col-start-1 col-end-12 fade-in">
              <TypingLoader />
            </div>
          )}

        </div>
      </div>

      <TextMessageBoxFile
        onSendMessage={handlePost}
        placeholder="Describe qué quieres saber de la imagen"
        disableCorrections
        accept="image/*"
      />
    </div>
  );
};
