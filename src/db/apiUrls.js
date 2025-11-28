import supabase, { supabaseUrl } from "./supabase";

export async function getUrls(user_id) {
  const { data, error } = await supabase
    .from("urls")
    .select("*")
    .eq("user_id", user_id);

  if (error) {
    console.log("Error fetching user URLs:", error.message);
    throw new Error("Failed to fetch user URLs");
  }

  if (data) {
    console.log("Fetched user URLs:", data);
  }

  return data;
}

export async function deleteUrl(id) {
  const { data, error } = await supabase.from("urls").delete().eq("id", id);

  if (error) {
    console.log("Error fetching user URLs:", error.message);
    throw new Error("Failed to fetch user URLs");
  }

  if (data) {
    console.log("Fetched user URLs:", data);
  }

  return data;
}

export async function createUrl(
  { title, longUrl, customUrl, user_id },
  qrcode
) {
  const short_url = Math.random().toString(36).substring(2, 8);
  const fileName = `qr-${short_url}`;

  const { error: storageError } = await supabase.storage
    .from("qr")
    .upload(fileName, qrcode);

  if (storageError) {
    throw new Error(storageError.message);
  }

  const qr = `${supabaseUrl}/storage/v1/object/public/qr/${fileName}`;

  const { data, error } = await supabase
    .from("urls")
    .insert([
      {
        title,
        original_url: longUrl,
        custom_url: customUrl || null,
        user_id,
        short_url,
        qr,
      },
    ])
    .select();

  if (error) {
    console.log("Error creating user URLs:", error.message);
    throw new Error("Failed to create user URLs");
  }

  if (data) {
    console.log("Created user URLs(called in apiUrls.js file):", data);
  }

  return data;
}

export async function getLongUrl(id) {
  const { data, error } = await supabase
    .from("urls")
    .select("id, original_url")
    .or(`short_url.eq.${id},custom_url.eq.${id}`)
    .single();

  if (error) {
    console.log("Error fetching user URLs:", error.message);
    throw new Error("Error fetching short link");
  }

  if (data) {
    console.log("Fetched long URL:", data);
  }

  return data;
}

export async function getUrl({ id, user_id }) {
  const { data, error } = await supabase
    .from("urls")
    .select("*")
    .eq("id", id)
    .eq("user_id", user_id)
    .single();

  if (error) {
    console.log(
      "Error fetching single URLs(getUrl function in apiUrls.js):",
      error.message
    );
    throw new Error("single URL not fetched");
  }

  if (data) {
    console.log("Fetched URL:", data);
  }

  return data;
}

export async function getClick(url_id) {
  const { data, error } = await supabase
    .from("clicks")
    .select("*")
    .eq("url_id", url_id);

  if (error) {
    console.log(
      "Error fetching single clicks(getClick function in apiUrls.js):",
      error.message
    );
    throw new Error("single click not fetched");
  }

  if (data) {
    console.log("Fetched clicks:", data);
  }

  return data;
}
