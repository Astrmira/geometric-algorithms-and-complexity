module

public import EpsNetsAnalysis.GridPattern

@[expose] public section

namespace EpsNets3D.DenseGrid
noncomputable section
open scoped Classical
open Finset

open BinaryGrid

def marked (d i : ℕ) (q : Cell) := q.1 / 2^i % 2 = 0 ∧ q.2 / 2^(d-i) % 2 = 0

def row (d i : ℕ) (q : Cell) : Label := (i,q.1/2^i/2,q.2/2^(d-i)/2)

theorem row_hit {d i : ℕ} {q : Cell} (e : marked d i q) : hit d q (row d i q) := by
  unfold marked at e
  simp only [hit,row]
  constructor <;> omega

theorem row_label {d i : ℕ} {q : Cell} (hi : i ≤ d) (hq : q ∈ cells d) :
    row d i q ∈ labels d := by
  have helper {j k x : ℕ} (h : x < 2^(j+k)) : x/2^k/2 < 2^(j-1) := by
    rw [pow_add,← Nat.div_lt_iff_lt_mul (by positivity)] at h
    cases j with
    | zero => simp only [pow_zero] at h; simp only [Nat.zero_sub,pow_zero]; omega
    | succ j => rw [pow_succ] at h; simp only [Nat.add_sub_cancel]; omega
  exact mem_labels.mpr ⟨hi,helper (j := d-i) (by rw [Nat.sub_add_cancel hi]; exact (mem_cells.mp hq).1),
    helper (j := i) (by rw [Nat.add_sub_of_le hi]; exact (mem_cells.mp hq).2)⟩

theorem mark_tail {i k n : ℕ} {u v : Cell} (hu : u ∈ cells k) (hv : v ∈ cells n)
    (hi : i ≤ n) (hp : 0 < i) :
    marked (k+n) (k+i) (join k n u v) ↔ marked n i v := by
  have e : (join k n u v).1/2^k = v.1 := congrArg Prod.fst (split_join hu hv).2
  unfold marked
  rw [pow_add (2:ℕ) k i,← Nat.div_div_eq_div_mul,e,show k+n-(k+i) = n-i by omega]
  have f : (join k n u v).2 / 2^(n-i) = v.2/2^(n-i) + 2^i*u.2 := by
    change (v.2+2^n*u.2)/_ = _
    rw [show (2:ℕ)^n*u.2 = 2^(n-i)*(2^i*u.2) by rw [← Nat.mul_assoc,← pow_add,Nat.sub_add_cancel hi],
      Nat.add_mul_div_left _ _ (by positivity)]
  rw [f,show (2:ℕ)^i*u.2 = 2*(2^(i-1)*u.2) by rw [← Nat.mul_assoc,← pow_succ',Nat.sub_add_cancel hp]]
  simp

theorem mark_first {n : ℕ} {u v : Cell} (hu : u ∈ cells 2) (hv : v ∈ cells n) :
    marked (2+n) 1 (join 2 n u v) ↔ marked 2 1 u := by
  have e : (join 2 n u v).2/2^n = u.2 := congrArg Prod.snd (split_join hu hv).1
  unfold marked
  rw [show 2+n-1 = n+1 by omega,pow_succ (2:ℕ) n,← Nat.div_div_eq_div_mul _ (2^n),e]
  simp only [join,pow_one,show (2:ℕ)-1 = 1 by decide]
  norm_num
  omega

def avoids (d start len : ℕ) (x : Cell) :=
  ∀ j < len, ¬marked d (start+2*j+1) x

theorem avoid_head {n len : ℕ} {u v : Cell} (hu : u ∈ cells 2) (hv : v ∈ cells n)
    (hl : 2*len ≤ n) :
    avoids (2+n) 0 (len+1) (join 2 n u v) ↔ ¬marked 2 1 u ∧ avoids n 0 len v := by
  have e (j : ℕ) (hj : j < len) :
      marked (2+n) (0+2*(j+1)+1) (join 2 n u v) ↔ marked n (0+2*j+1) v := by
    rw [show 0+2*(j+1)+1 = 2+(0+2*j+1) by omega]
    exact mark_tail hu hv (by omega) (by omega)
  constructor
  · intro h
    exact ⟨fun x => h 0 (by omega) ((mark_first hu hv).mpr x),
      fun j hj x => h (j+1) (by omega) ((e j hj).mpr x)⟩
  · rintro ⟨h,f⟩ j hj
    cases j with
    | zero => exact fun x => h ((mark_first hu hv).mp x)
    | succ j => exact fun x => f j (by omega) ((e j (by omega)).mp x)

private theorem four_check :
    ((cells 2).filter fun x => ¬ (x.1/2%2 = 0 ∧ x.2/2%2 = 0)).card = 12 := by
  decide

theorem avoid_count (n l : ℕ) (hl : 2*l ≤ n) :
    4^l*((cells n).filter (avoids n 0 l)).card = 3^l*4^n := by
  induction l generalizing n with
  | zero =>
    have e : (cells n).filter (avoids n 0 0) = cells n := filter_true_of_mem (fun x _ => by simp [avoids])
    rw [e,cells_card]; simp
  | succ l ih =>
    obtain ⟨n,rfl⟩ := Nat.exists_eq_add_of_le (show 2 ≤ n by omega)
    have h := ih n (by omega)
    have eq : ((cells (2+n)).filter (avoids (2+n) 0 (l+1))).card =
        12*((cells n).filter (avoids n 0 l)).card := by
      rw [← four_check,card_filter,sum_join,card_filter,card_filter,sum_mul]
      apply sum_congr rfl
      intro u hu
      rw [mul_sum]
      apply sum_congr rfl
      intro v hv
      have e := avoid_head (len := l) hu hv (by omega)
      rw [e]
      simp only [marked,pow_one,show (2:ℕ)-1 = 1 by decide]
      split_ifs <;> simp_all
    rw [eq,pow_succ,pow_succ,pow_add (4:ℕ) 2 n]
    linarith only [h]

theorem shifted_count (s n l : ℕ) (hl : 2*l ≤ n) :
    4^l*((cells (s+n)).filter (avoids (s+n) s l)).card = 3^l*4^(s+n) := by
  have e : ((cells (s+n)).filter (avoids (s+n) s l)).card =
      (cells s).card*((cells n).filter (avoids n 0 l)).card := by
    rw [card_filter,sum_join]
    apply sum_const_nat
    intro u hu
    rw [card_filter]
    apply sum_congr rfl
    intro v hv
    have eq : avoids (s+n) s l (join s n u v) ↔ avoids n 0 l v := by
      unfold avoids
      apply forall_congr'
      intro j
      apply forall_congr'
      intro hj
      rw [show s+2*j+1 = s+(0+2*j+1) by omega]
      exact not_congr (mark_tail hu hv (by omega) (by omega))
    simp [eq]
  rw [e,cells_card,pow_add (4:ℕ) s n]
  linarith only [congrArg (fun z => 4^s*z) (avoid_count n l hl)]

theorem rare (d s r : ℕ) (h : s+2*(4*(r+2)) ≤ d) :
    2^(r+2)*((cells d).filter (avoids d s (4*(r+2)))).card ≤ 4^d := by
  obtain ⟨n,rfl⟩ := Nat.exists_eq_add_of_le (show s ≤ d by omega)
  have e := shifted_count s n (4*(r+2)) (by omega)
  apply Nat.le_of_mul_le_mul_left _ (show 0 < 4^(4*(r+2)) by positivity)
  have le : 2^(r+2)*3^(4*(r+2)) ≤ (4:ℕ)^(4*(r+2)) := by
    rw [pow_mul,pow_mul,← mul_pow]
    exact Nat.pow_le_pow_left (by decide) _
  calc
    _ = 2^(r+2) * (3^(4*(r+2))*4^(s+n)) := by rw [← e]; ring
    _ ≤ _ := by rw [← Nat.mul_assoc]; exact Nat.mul_le_mul_right _ le

theorem row_mass {d : ℕ} {r : Label} (hr : r ∈ labels d) :
    ((cells d).filter (hit d · r)).card ≤ 2^d := by
  let i := r.1
  let n := d-i
  have h : i+n = d := Nat.add_sub_of_le (mem_labels.mp hr).1
  let f := fun x => ((front i n x).1,(back i n x).2)
  have sz : ((range (2^i)) ×ˢ range (2^n)).card = 2^d := by
    rw [card_product,card_range,card_range,← pow_add,h]
  rw [← sz]
  apply card_le_card_of_injOn f
  · intro x hx
    exact mem_product.mpr ⟨mem_range.mpr (Nat.mod_lt _ (by positivity)),
      mem_range.mpr (Nat.mod_lt _ (by positivity))⟩
  intro x hx y hy e
  have xh := (mem_filter.mp hx).2
  have yh := (mem_filter.mp hy).2
  have ef : front i n x = front i n y := Prod.ext (Prod.mk.inj e).1 (xh.2.trans yh.2.symm)
  have eb : back i n x = back i n y := Prod.ext (xh.1.trans yh.1.symm) (Prod.mk.inj e).2
  exact (join_split i n x).symm.trans (by rw [ef,eb,join_split])

def deleted (d i : ℕ) (E : Finset Label) :=
  ((E.filter (fun r => r.1 = i)).biUnion (fun r => (cells d).filter (hit d · r)))

theorem deletion_sum {d : ℕ} {E : Finset Label} (sub : E ⊆ labels d) (I : Finset ℕ) :
    ∑ i ∈ I, (deleted d i E).card ≤ E.card * 2^d := by
  have e (i : ℕ) (_ : i ∈ I) : (deleted d i E).card ≤
      (E.filter (fun r => r.1 = i)).card * 2^d := by
    apply card_biUnion_le.trans
    exact (sum_le_sum (fun r hr => row_mass (sub (mem_filter.mp hr).1))).trans_eq (by simp)
  have h := sum_le_sum e
  rw [← sum_mul,sum_card_fiberwise_eq_card_filter E I Prod.fst] at h
  exact h.trans (Nat.mul_le_mul_right _ (card_filter_le _ _))

end
end EpsNets3D.DenseGrid
