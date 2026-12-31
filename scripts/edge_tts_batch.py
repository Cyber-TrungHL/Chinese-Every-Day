"""Tạo nhiều file mp3 bằng edge-tts trong một tiến trình (scripts/build-store-audio.mjs gọi file này).

stdin:  JSON {"rate": "-10%", "jobs": [{"text": "...", "voice": "zh-CN-...", "file": "đường dẫn .mp3"}]}
stdout: JSON {"failed": [{"text": "...", "error": "..."}]}
"""
import asyncio
import json
import os
import sys

import edge_tts

CONCURRENCY = 8
ATTEMPTS = 4
MIN_BYTES = 500


async def make(job, rate, gate):
    part = job["file"] + ".part"
    error = ""
    async with gate:
        for attempt in range(1, ATTEMPTS + 1):
            try:
                await asyncio.wait_for(edge_tts.Communicate(job["text"], job["voice"], rate=rate).save(part), 30)
                if os.path.getsize(part) <= MIN_BYTES:
                    raise RuntimeError("file âm thanh rỗng")
                # Ghi xong mới đổi tên, để lần chạy bị ngắt giữa chừng không để lại file hỏng
                os.replace(part, job["file"])
                return None
            except Exception as e:
                error = f"{type(e).__name__}: {e}"
                if attempt < ATTEMPTS:
                    await asyncio.sleep(attempt)
    if os.path.exists(part):
        os.remove(part)
    return {"text": job["text"], "error": error}


async def main():
    data = json.loads(sys.stdin.buffer.read().decode("utf-8"))
    gate = asyncio.Semaphore(CONCURRENCY)
    failed = []
    done = 0
    for task in asyncio.as_completed([make(j, data["rate"], gate) for j in data["jobs"]]):
        result = await task
        done += 1
        if result:
            failed.append(result)
        if done % 50 == 0:
            print(f"  … {done}/{len(data['jobs'])}", file=sys.stderr, flush=True)
    sys.stdout.buffer.write(json.dumps({"failed": failed}, ensure_ascii=False).encode("utf-8"))


asyncio.run(main())
