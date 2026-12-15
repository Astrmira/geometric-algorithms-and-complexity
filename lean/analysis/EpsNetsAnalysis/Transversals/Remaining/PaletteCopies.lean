module

public import EpsNetsAnalysis.Transversals.Remaining.Copies
public import EpsNetsAnalysis.BinaryPlanar

@[expose] public section
namespace EpsNets3D.Transversals.Ratios
open Finset BinaryGrid Real
open scoped Classical
noncomputable section

variable {d s : ℕ} {R u t : ℝ}

def rows (d : ℕ) := (range (2^d)).image fun j => aspect (testEllipse d (0,j))
def queries (d : ℕ) (q : cells d) := testEllipse d q.val

theorem row_count (d : ℕ) : (rows d).card ≤ 2^d :=
  card_image_le.trans (card_range _).le

theorem row_pos (d : ℕ) (x : ℝ) (m : x ∈ rows d) : 0 < x := by
  obtain ⟨_,_,rfl⟩ := mem_image.mp m
  exact aspect_pos _

theorem row_mem (d : ℕ) (q : cells d) : aspect (queries d q) ∈ rows d :=
  mem_image.mpr ⟨q.val.2,mem_range.mpr (mem_cells.mp q.property).2,rfl⟩

theorem row_table (d : ℕ) :
    Represents (localTest (queries d)) d (ellipsePoint d) :=
  fun q h => ⟨⟨q,h⟩,fun _ l => ellipse_iff l h⟩

theorem one_cost (hd : 1 ≤ d) (N : Finset Site)
    (h : StrongNet (localTest (queries d)) (1/(2:ℝ)^d) ((labels d).image (ellipsePoint d)) N) :
    ((d:ℝ)+3)*2^d/8 ≤ N.card := by
  have a := (row_table d).bound hd (ε:=1/(2:ℝ)^d) (by positivity) N (by
    convert h using 1
    ext p; simp)
  have hp : (2:ℝ)^(d-1) = 2^d/2 := by
    rw [eq_div_iff (by norm_num),← pow_succ,Nat.sub_add_cancel hd]
  have eq : 1 - 1/(2:ℝ)^d * 2^(d-1) = 1/2 := by rw [hp]; field_simp; ring
  rw [eq] at a
  have card : 4*((labels d).card:ℝ) = ((d:ℝ)+3)*2^d := by exact_mod_cast labels_card hd
  linarith only [card,a]

-- 取整损失对所有实数门槛一致，包含副本数恰为一的情况。
theorem copy_number (up : 0 < u) (h : u ≤ R) :
    ∃ a : ℕ, (a:ℝ)*u ≤ R ∧ R ≤ 2*(a:ℝ)*u := by
  let a := ⌊R/u⌋₊
  have p : 1 ≤ a := Nat.le_floor (by rw [Nat.cast_one]; exact (one_le_div up).mpr h)
  have q : 1 ≤ (a:ℝ) := by exact_mod_cast p
  refine ⟨a,(le_div_iff₀ up).mp (Nat.floor_le (div_nonneg (up.le.trans h) up.le)),?_⟩
  have l : R/u < a+1 := Nat.lt_floor_add_one (R/u)
  exact (div_le_iff₀ up).mp (by linarith)

theorem binary_depth (ht : 2 ≤ t) :
    ∃ d : ℕ, 1 ≤ d ∧ (2:ℝ)^d ≤ t ∧ 1+log t ≤ (d:ℝ)+3 := by
  obtain ⟨d,lo,hi⟩ := exists_nat_pow_near (x:=t) (y:=(2:ℝ)) (by linarith) (by norm_num)
  have hd : 1 ≤ d := by
    by_contra! h
    have e : d = 0 := by omega
    rw [e] at hi
    norm_num at hi
    linarith
  refine ⟨d,hd,lo,?_⟩
  have v := Real.log_le_log (by linarith) hi.le
  rw [Real.log_pow,Nat.cast_add,Nat.cast_one] at v
  have z := Real.log_le_sub_one_of_pos (by norm_num : (0:ℝ) < 2)
  linarith [mul_le_mul_of_nonneg_left z (by positivity : 0 ≤ (d:ℝ)+1)]

def cost (R : ℝ) (s : ℕ) := R*(1+log (min (s:ℝ) R))

theorem many_ratios (rr : 2 ≤ R) (h : 2 ≤ min (s:ℝ) R) :
    ∃ S : Finset ℝ, S.card ≤ s ∧ (∀ x ∈ S, 0 < x) ∧ S.Nonempty ∧
      ∃ P, ∀ N, StrongNet (opened (S:=S)) (1/R) P N → cost R s / 16 ≤ N.card := by
  obtain ⟨d,hd,u,v⟩ := binary_depth h
  have s1 : 2^d ≤ s := by exact_mod_cast u.trans (min_le_left _ _)
  have ne : (rows d).Nonempty :=
    ⟨_,mem_image_of_mem _ (mem_range.mpr (by positivity : 0 < 2^d))⟩
  refine ⟨rows d,(row_count d).trans s1,row_pos d,ne,?_⟩
  obtain ⟨a,cap,lo⟩ := copy_number (by positivity : (0:ℝ) < 2^d) (u.trans (min_le_right _ _))
  have rp : 0 < R := by linarith
  obtain ⟨P,l⟩ := duplicate rp (by positivity) cap (fun _ => ⟨rfl,rfl⟩)
    (row_mem d) (one_cost hd)
  refine ⟨P,fun N net => le_trans ?_ (l N net)⟩
  unfold cost
  linarith only [mul_le_mul_of_nonneg_left v rp.le,
    mul_le_mul_of_nonneg_right lo (by positivity : 0 ≤ (d:ℝ)+3)]

def dot : E := ⟨1,1,0,0,1,by norm_num,by norm_num,by norm_num⟩

theorem dot_cost (N : Finset Site)
    (h : StrongNet (localTest (fun _ : Unit => dot)) (1/2) {(0,0)} N) : 1 ≤ (N.card:ℝ) := by
  have e : localTest (fun _ : Unit => dot) () (0,0) := by
    norm_num [localTest,dot,ContinuousAxisEllipse2.contains]
  obtain ⟨p,m,_⟩ := h.2 () (by norm_num [filter_singleton,e])
  exact_mod_cast (show 1 ≤ N.card from card_pos.mpr ⟨p,m⟩)

theorem few_ratios (rr : 2 ≤ R) (ss : 1 ≤ s) (h : min (s:ℝ) R < 2) :
    ∃ S : Finset ℝ, S.card ≤ s ∧ (∀ x ∈ S, 0 < x) ∧ S.Nonempty ∧
      ∃ P, ∀ N, StrongNet (opened (S:=S)) (1/R) P N → cost R s / 16 ≤ N.card := by
  let S : Finset ℝ := {aspect dot}
  have rp : 0 < R := by linarith
  have one : s = 1 := by
    have sm : (s:ℝ) < 2 := (min_lt_iff.mp h).resolve_right (not_lt.mpr rr)
    have ns : s < 2 := by exact_mod_cast sm
    omega
  refine ⟨S,by simpa [S] using ss,by simpa [S] using aspect_pos dot,singleton_nonempty _,?_⟩
  obtain ⟨a,cap,lo⟩ := copy_number (by norm_num : (0:ℝ) < 2) rr
  have e : ∀ _q : Unit, aspect dot ∈ S := fun _ => mem_singleton_self _
  obtain ⟨P,l⟩ := duplicate (D:=fun _ : Unit => dot) rp (by norm_num) cap
    (fun _ => ⟨rfl,rfl⟩) e dot_cost
  refine ⟨P,fun N net => le_trans ?_ (l N net)⟩
  rw [cost,one,Nat.cast_one,min_eq_left (by linarith : 1 ≤ R),log_one]
  linarith

end
end EpsNets3D.Transversals.Ratios
