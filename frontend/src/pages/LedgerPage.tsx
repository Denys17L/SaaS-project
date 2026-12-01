
import { useState } from "react";
import { FileCheck, ShieldCheck, ShieldAlert, History } from "lucide-react";
import { useClub, sha256 } from "../store/ClubContext";

type Props = { dark: boolean };

export default function LedgerPage({ dark }: Props) {
  const { ledger } = useClub();

  const [fileHash, setFileHash] = useState("");
  const [fileName, setFileName] = useState("");
  const [checking, setChecking] = useState(false);
  const [valid, setValid] = useState<boolean | null>(null);
  const [chainValid, setChainValid] = useState<boolean | null>(null);

  const card = dark ? "bg-[#192A40] border-[#2A3D55]" : "bg-white border-gray-200";
  const text = dark ? "text-white" : "text-[#1D2939]";
  const muted = dark ? "text-gray-400" : "text-gray-500";

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setChecking(true);
    setFileName(file.name);
    setValid(null);

    try {
      const hash = await sha256(
        await file.arrayBuffer().then((buffer) =>
          Array.from(new Uint8Array(buffer))
            .map((byte) => byte.toString(16).padStart(2, "0"))
            .join("")
        )
      );

      setFileHash(hash);
      setValid(null);
    } catch {
      setFileHash("");
      setValid(false);
    } finally {
      setChecking(false);
    }
  }

  async function verifyChain() {
    let previousHash = "0x0";
    let correct = true;

    for (const event of ledger) {
      const expected = await sha256(
        previousHash +
        event.type +
        JSON.stringify(event.payload) +
        event.at
      );

      if (event.prevHash !== previousHash || event.hash !== expected) {
        correct = false;
        break;
      }

      previousHash = event.hash;
    }

    setChainValid(correct);
  }

  return (
    <div className="space-y-7">
      <div>
        <h1 className={`text-2xl font-bold ${text}`}>Historia zdarzeń</h1>
        <p className={`mt-1 text-sm ${muted}`}>
          Rejestr operacji i weryfikacja integralności danych.
        </p>
      </div>

      <div className={`rounded-2xl border p-5 ${card}`}>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-500/10 p-3 text-blue-500">
            <History size={22} />
          </div>
          <div>
            <h2 className={`font-semibold ${text}`}>Lokalny rejestr zdarzeń</h2>
            <p className={`text-xs ${muted}`}>
              Symulacja łańcucha bloków oparta na SHA-256
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className={`rounded-xl p-4 ${dark ? "bg-[#101D30]" : "bg-gray-50"}`}>
            <p className={`text-xs ${muted}`}>Liczba zdarzeń</p>
            <p className={`mt-2 text-2xl font-bold ${text}`}>{ledger.length}</p>
          </div>
          <div className={`rounded-xl p-4 ${dark ? "bg-[#101D30]" : "bg-gray-50"}`}>
            <p className={`text-xs ${muted}`}>Typ sieci</p>
            <p className={`mt-2 font-semibold ${text}`}>Local simulation</p>
          </div>
        </div>

        <button
          onClick={verifyChain}
          className="mt-5 rounded-xl bg-[#1D3B64] px-4 py-3 text-sm font-medium text-white"
        >
          Sprawdź integralność rejestru
        </button>

        {chainValid !== null && (
          <div className={`mt-4 flex items-center gap-2 text-sm ${
            chainValid ? "text-green-500" : "text-red-500"
          }`}>
            {chainValid ? <ShieldCheck size={19} /> : <ShieldAlert size={19} />}
            {chainValid
              ? "Weryfikacja zakończona: łańcuch jest poprawny."
              : "Wykryto niezgodność w łańcuchu zdarzeń."}
          </div>
        )}
      </div>

      <div className={`rounded-2xl border p-5 ${card}`}>
        <div className="flex items-center gap-3">
          <FileCheck size={22} className="text-blue-500" />
          <div>
            <h2 className={`font-semibold ${text}`}>Weryfikacja dokumentu</h2>
            <p className={`text-xs ${muted}`}>
              Oblicz SHA-256 wybranego pliku.
            </p>
          </div>
        </div>

        <label className={`mt-5 block cursor-pointer rounded-xl border border-dashed p-6 text-center ${
          dark ? "border-gray-600" : "border-gray-300"
        }`}>
          <FileCheck className="mx-auto mb-2 text-blue-500" size={27} />
          <span className={`text-sm font-medium ${text}`}>
            Wybierz dokument
          </span>
          <p className={`mt-1 text-xs ${muted}`}>
            PDF, DOCX, JPG lub dowolny inny plik
          </p>
          <input type="file" className="hidden" onChange={onFile} />
        </label>

        {checking && <p className={`mt-4 text-sm ${muted}`}>Obliczanie skrótu...</p>}

        {fileHash && (
          <div className={`mt-4 rounded-xl p-4 ${dark ? "bg-[#101D30]" : "bg-gray-50"}`}>
            <p className={`text-sm font-medium ${text}`}>{fileName}</p>
            <p className={`mt-3 text-xs ${muted}`}>SHA-256</p>
            <code className="mt-2 block break-all text-xs text-blue-500">
              {fileHash}
            </code>
            <button
              onClick={() => navigator.clipboard.writeText(fileHash)}
              className="mt-3 text-xs underline"
            >
              Kopiuj hash
            </button>
          </div>
        )}
      </div>

      <div className={`rounded-2xl border p-5 ${card}`}>
        <h2 className={`mb-5 font-semibold ${text}`}>Historia operacji</h2>

        {ledger.length === 0 && (
          <p className={`text-sm ${muted}`}>
            Brak zdarzeń. Dodaj transakcję albo zagłosuj w propozycji.
          </p>
        )}

        <div className="space-y-3">
          {[...ledger].reverse().map((event) => (
            <div
              key={event.id}
              className={`rounded-xl border p-4 ${dark ? "border-[#2A3D55]" : "border-gray-100"}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`text-sm font-semibold ${text}`}>
                  {event.type}
                </span>
                <span className={`text-xs ${muted}`}>
                  {new Date(event.at).toLocaleString("pl-PL")}
                </span>
              </div>

              <p className={`mt-3 text-xs ${muted}`}>Hash</p>
              <code className="block break-all text-xs text-green-500">
                {event.hash}
              </code>

              <p className={`mt-3 text-xs ${muted}`}>Previous hash</p>
              <code className="block break-all text-xs opacity-70">
                {event.prevHash}
              </code>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
