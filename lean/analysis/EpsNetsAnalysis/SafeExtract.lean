module

public import EpsNetsAnalysis.SafeCuts

@[expose] public section

namespace EpsNets3D.DenseGrid
noncomputable section
open scoped Classical
open Finset

open BinaryGrid

private theorem same_card' (B : Finset Cell) (p : Cell → Prop) (d e : DecidablePred p) :
    (@Finset.filter Cell p d B).card = (@Finset.filter Cell p e B).card := by
  rw [Subsingleton.elim d e]


def spacing (h r m : ℕ) := gapSize h r + m + 2*h + 1

private theorem safe0 (h n r m : ℕ) (f : ℕ → ℕ) (S : Finset Cell)
    (W : Cell → Finset Cell) (cap : ∀ q, (W q).card + 1 ≤ 2^m)
    (first : f 0 = 0) (lim : ∀ i ≤ h, f i ≤ n)
    (sep : ∀ i < h, f i + spacing h r m ≤ f (i+1))
    (sub : S ⊆ cells n) (dense : 4^n ≤ 2^r*S.card) : ∃ T ⊆ S, Pattern h n f T ∧ Safe h n f W T := by
  induction h generalizing n r m f S W with
  | zero =>
    obtain ⟨a,ha⟩ := card_pos.mp (show 0 < S.card by
      by_contra! he
      rw [Nat.eq_zero_of_le_zero he,mul_zero] at dense
      exact (by positivity : 0 < (4:ℕ)^n).not_ge dense)
    refine ⟨{a},singleton_subset_iff.mpr ha,⟨fun _ => a,fun _ _ => mem_singleton_self _,?_⟩,?_⟩
    case refine_2 =>
      intro i _ x hx y hy _ _ _ _
      rw [mem_singleton.mp hx,mem_singleton.mp hy]
      exact ⟨rfl,rfl⟩
    intro i hi x hx y hy
    have he : x = y := by
      have ex := mem_cells.mp hx
      have ey := mem_cells.mp hy
      simp at ex ey
      exact Prod.ext (ex.1.trans ey.1.symm) (ex.2.trans ey.2.symm)
    subst y
    simp [same]
  | succ h ih =>
    let k := f 1
    have e := lim 1 (by omega)
    obtain ⟨n,rfl⟩ := Nat.exists_eq_add_of_le e
    have bound : 4*r+7+m ≤ k := by
      have h1 := sep 0 (by omega)
      rw [first,zero_add,zero_add] at h1
      have h2 : (1:ℕ) ≤ 4^h := by exact Nat.one_le_pow _ _ (by decide)
      unfold spacing gapSize at h1
      rw [pow_succ] at h1
      unfold k
      nlinarith
    let p := fun a b v => join k n (a,b) v ∈ S
    have den : (range (2^k)).card*((range (2^k)).card*(cells n).card) ≤
        2^r * ∑ a ∈ range (2^k), ∑ b ∈ range (2^k), ((cells n).filter (p a b)).card := by
      have e : 4^(k+n) ≤ 2^r*S.card := dense
      rw [grid_count (d := k+n) sub,sum_join] at e
      rw [card_range,cells_card,← Nat.mul_assoc,← mul_pow,show (2:ℕ)*2 = 4 by decide,← pow_add]
      unfold cells at *
      simpa only [p,sum_product,card_filter] using e
    let Y := fun a b x => (W (join k n (a,b) x)).image (front k n)
    have le (a b : ℕ) (x : Cell) : (Y a b x).card ≤ 2^m-1 :=
      card_image_le.trans (by have := cap (join k n (a,b) x); omega)
    obtain ⟨a,ha,b,hb,c,hc,d,hd,ne,ne',hh⟩ := clean_rectangle (range (2^k)) (cells n) p Y r _ le
      (by
        rw [card_range,Nat.sub_add_cancel (Nat.succ_le_of_lt (by positivity : 0 < 2^m)),← pow_add]
        exact Nat.pow_le_pow_right (by decide) bound)
      ⟨(0,0),by simp⟩ (by
        apply den.trans_eq
        congr 1
        exact sum_congr rfl (fun _ _ => sum_congr rfl (fun _ _ => same_card' _ _ _ _)))
    let T := (cells n).filter (square p Y a b c d)
    have dense' : 4^n ≤ 2^(4*r+6)*T.card := by rw [cells_card] at hh; exact hh
    let U : Finset Cell := ({a,b} : Finset ℕ) ×ˢ ({c,d} : Finset ℕ)
    have pairs (x : Cell) : x ∈ U ↔ (x.1 = a ∨ x.1 = b) ∧ (x.2 = c ∨ x.2 = d) := by simp [U]
    have uc : U.card = 4 := by simp [U,ne,ne']
    have upper : U ⊆ cells k := by
      intro x hx
      obtain ⟨i,j⟩ := (pairs x).mp hx
      refine mem_product.mpr ⟨?_,?_⟩
      · rcases i with h|h <;> rwa [h]
      · rcases j with h|h <;> rwa [h]
    have g : spacing h (4*r+6) (m+2) = spacing (h+1) r m := by
      unfold spacing gapSize; rw [pow_succ]; ring
    have high : ∀ i ≤ h, k ≤ f (i+1) := by
      intro i hi
      induction i with
      | zero => exact le_rfl
      | succ i ihi =>
        have := sep (i+1) (by omega)
        have := ihi (by omega)
        omega
    have cap' (x) : (tails k n W U x).card+1 ≤ 2^(m+2) := by
      have a := tail_size (k := k) (n := n) (U := U) (W := W)
        (D := 2^m-1) (fun q => by have := cap q; omega) x
      have : 0 < (2:ℕ)^m := by positivity
      rw [uc] at a
      rw [pow_add]; omega
    obtain ⟨V,subV,pat,safe⟩ := ih n (4*r+6) (m+2) (fun i => f (i+1)-k) T _ cap' (by simp [k])
      (by intro i hi; have := lim (i+1) (by omega); dsimp [k]; omega)
      (by intro i hi; have := sep (i+1) (by omega); have := high i (by omega); rw [g]; omega)
      (filter_subset _ _) dense'
    have incl : V ⊆ cells n := subV.trans (filter_subset _ _)
    have ok (x : Cell) (hx : x ∈ V) (u : Cell) (hu : u ∈ U) :=
      square_ok (mem_filter.mp (subV hx)).2 ((pairs u).mp hu).1 ((pairs u).mp hu).2
    refine ⟨expand k n U V,?_,?_,?_⟩
    · intro y hy
      obtain ⟨u,hu,h'⟩ := mem_biUnion.mp hy
      obtain ⟨x,hx,rfl⟩ := mem_image.mp h'
      exact (ok x hx u hu).1
    · refine recur_step first rfl lim high incl pat
        (mem_range.mp ha) (mem_range.mp hb) (mem_range.mp hc) (mem_range.mp hd) ne ne' ?_
      intro x hx u h1 h2
      exact mem_biUnion.mpr ⟨u,(pairs u).mpr ⟨h1,h2⟩,mem_image_of_mem _ hx⟩
    apply safe_expand first rfl lim high upper incl _ safe
    intro x hx u hu v hv z hz
    have r := (ok x hx u hu).2 _ (mem_image_of_mem (front k n) hz)
    obtain ⟨i,j⟩ := (pairs v).mp hv
    exact ⟨fun e => (r.1 (by rwa [e])).trans e,fun e => (r.2 (by rwa [e])).trans e⟩

/-- 给定间距足够大的切口，密度在各横纵字母的两次复制中至多损失四次方。 -/
theorem safe_extract (h d r m : ℕ) (f : ℕ → ℕ) (S : Finset Cell)
    (W : Cell → Finset Cell) (cap : ∀ q, (W q).card + 1 ≤ 2^m)
    (lim : ∀ i ≤ h, f i ≤ d) (sep : ∀ i < h, f i + spacing h r m ≤ f (i+1))
    (sub : S ⊆ cells d) (dense : 4^d ≤ 2^r*S.card) : ∃ T ⊆ S, Pattern h d f T ∧ Safe h d f W T := by
  obtain ⟨n,rfl⟩ := Nat.exists_eq_add_of_le (lim 0 (by omega))
  let k := f 0
  let T := fun u => (cells n).filter (fun v => join k n u v ∈ S)
  have ex : ∃ u ∈ cells k, 4^n ≤ 2^r*(T u).card := by
    by_contra! hn
    have e := sum_lt_sum_of_nonempty (s := cells k) (show (cells k).Nonempty from ⟨(0,0),by simp⟩) hn
    rw [← mul_sum,sum_const,smul_eq_mul,cells_card,← pow_add] at e
    apply e.not_ge
    rw [grid_count sub,sum_join] at dense
    simpa only [T,k,card_filter] using dense
  obtain ⟨u,hu,e⟩ := ex
  have hi (i : ℕ) (l : i ≤ h) : k ≤ f i := by
    induction i with
    | zero => exact le_rfl
    | succ i ih =>
      have := ih (by omega)
      have := sep i (by omega)
      omega
  have up (i : ℕ) (l : i ≤ h) : f i-k ≤ n := by
    have := lim i l
    unfold k; omega
  have cap' (x : Cell) : (tails k n W {u} x).card+1 ≤ 2^m := by
    have l := tail_size (k := k) (n := n) (U := {u}) (W := W)
      (D := 2^m-1) (fun q => by have := cap q; omega) x
    rw [card_singleton,one_mul] at l
    have : 0 < (2:ℕ)^m := by positivity
    omega
  obtain ⟨V,subV,⟨g,hg,eq⟩,safe⟩ := safe0 h n r m (fun i => f i-k) (T u) _ cap' (by simp [k]) up
    (by intro i l; have := sep i l; have := hi i l.le; omega) (filter_subset _ _) e
  have incl : V ⊆ cells n := subV.trans (filter_subset _ _)
  refine ⟨V.image (join k n u),?_,⟨fun x => join k n u (g x),fun x hx =>
    mem_image_of_mem _ (hg x hx),?_⟩,safe_fixed u hu incl hi lim safe⟩
  · intro x hx
    obtain ⟨v,hv,rfl⟩ := mem_image.mp hx
    exact (mem_filter.mp (subV hv)).2
  intro i li x hx y hy
  have hs := join_same (up i li) hu hu (incl (hg x hx)) (incl (hg y hy))
  rw [Nat.add_sub_of_le (hi i li),and_iff_right rfl] at hs
  exact hs.trans (eq i li x hx y hy)

end
end EpsNets3D.DenseGrid
