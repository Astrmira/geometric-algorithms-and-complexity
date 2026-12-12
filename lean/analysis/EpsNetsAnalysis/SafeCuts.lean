module

public import EpsNetsAnalysis.CleanPair
public import EpsNetsAnalysis.GridPattern

@[expose] public section

namespace EpsNets3D.DenseGrid
noncomputable section
open scoped Classical
open Finset

open BinaryGrid


/-- 两条保留列在某个切口上的行不同，则后一列的行不能是前一列的污染目标。 -/
def Safe (h d : ℕ) (f : ℕ → ℕ) (W : Cell → Finset Cell) (S : Finset Cell) :=
  ∀ i ≤ h, ∀ x ∈ S, ∀ y ∈ S, ∀ z ∈ W x, z ∈ cells d →
    same d (f i) y z → same d (f i) x y

def tails (k n : ℕ) (W : Cell → Finset Cell) (U : Finset Cell) (x : Cell) :=
  U.biUnion fun u => (W (join k n u x)).image (back k n)

def expand (k n : ℕ) (U T : Finset Cell) :=
  U.biUnion fun u => T.image (join k n u)

variable {h k n : ℕ} {U T S : Finset Cell} {W : Cell → Finset Cell} {f : ℕ → ℕ}

theorem tail_size {D : ℕ} (cap : ∀ q, (W q).card ≤ D) (x : Cell) :
    (tails k n W U x).card ≤ U.card*D := by
  apply card_biUnion_le.trans
  simpa only [sum_const,smul_eq_mul] using (sum_le_sum (s := U) fun u _ =>
    (show ((W (join k n u x)).image (back k n)).card ≤ D from card_image_le.trans (cap _)))

theorem tail_mem {u x z : Cell} (hu : u ∈ U) (hz : z ∈ W (join k n u x)) :
    back k n z ∈ tails k n W U x :=
  mem_biUnion.mpr ⟨u,hu,mem_image_of_mem _ hz⟩

theorem safe_expand (h0 : f 0 = 0) (h1 : f 1 = k)
    (lim : ∀ i ≤ h+1, f i ≤ k+n) (high : ∀ i ≤ h, k ≤ f (i+1))
    (u : U ⊆ cells k) (t : T ⊆ cells n)
    (avoid : ∀ x ∈ T, ∀ a ∈ U, ∀ b ∈ U, ∀ z ∈ W (join k n a x),
      ((front k n z).1 = b.1 → a.1 = b.1) ∧ ((front k n z).2 = b.2 → a.2 = b.2))
    (safe : Safe h n (fun i => f (i+1)-k) (tails k n W U) T) :
    Safe (h+1) (k+n) f W (expand k n U T) := by
  intro i hi x hx0 y hy0
  obtain ⟨a,ha,x'⟩ := mem_biUnion.mp hx0
  obtain ⟨x,hx,rfl⟩ := mem_image.mp x'
  obtain ⟨b,hb,y'⟩ := mem_biUnion.mp hy0
  obtain ⟨y,hy,rfl⟩ := mem_image.mp y'
  intro z hz mz eq
  have az := avoid x hx a ha b hb z hz
  have tz := tail_mem ha hz
  obtain ⟨l,r⟩ := parts mz
  have e : same (k+n) (f i) (join k n b y) (join k n (front k n z) (back k n z)) := by
    rwa [join_split]
  cases i with
  | zero =>
    rw [h0,same_first (join_mem (u hb) (t hy)) (join_mem l r),x_eq (u hb) l (t hy) r] at e
    have v := safe 0 (Nat.zero_le _) _ hx _ hy _ tz r
    simp only [zero_add,h1,Nat.sub_self] at v
    rw [same_first (t hy) r,same_first (t hx) (t hy)] at v
    rw [h0,same_first (join_mem (u ha) (t hx)) (join_mem (u hb) (t hy)),
      x_eq (u ha) (u hb) (t hx) (t hy)]
    exact ⟨az.1 e.1.symm,v e.2⟩
  | succ i =>
    have lo := high i (by omega)
    have hi' := lim (i+1) hi
    have le : f (i+1)-k ≤ n := by omega
    have e1 := join_same le (u hb) l (t hy) r
    have e2 := join_same le (u ha) (u hb) (t hx) (t hy)
    rw [Nat.add_sub_of_le lo] at e1 e2
    obtain ⟨s,v⟩ := e1.mp e
    exact e2.mpr ⟨az.2 s.symm,safe i (by omega) _ hx _ hy _ tz r v⟩

/-- 前缀固定时，只需将污染目标投到后缀。 -/
theorem safe_fixed (a : Cell) (ha : a ∈ cells k) (t : T ⊆ cells n)
    (lo : ∀ i ≤ h, k ≤ f i) (hi : ∀ i ≤ h, f i ≤ k+n)
    (safe : Safe h n (fun i => f i-k) (tails k n W {a}) T) :
    Safe h (k+n) f W (T.image (join k n a)) := by
  intro i e x hx0 y hy0
  obtain ⟨x,hx,rfl⟩ := mem_image.mp hx0
  obtain ⟨y,hy,rfl⟩ := mem_image.mp hy0
  intro z hz mz eq
  obtain ⟨l,r⟩ := parts mz
  have le : f i-k ≤ n := by have := hi i e; omega
  have e1 := join_same le ha l (t hy) r
  have e2 := join_same le ha ha (t hx) (t hy)
  rw [Nat.add_sub_of_le (lo i e)] at e1 e2
  rw [join_split] at e1
  exact e2.mpr ⟨rfl,safe i e _ hx _ hy _ (tail_mem (mem_singleton_self a) hz) r (e1.mp eq).2⟩

end
end EpsNets3D.DenseGrid
