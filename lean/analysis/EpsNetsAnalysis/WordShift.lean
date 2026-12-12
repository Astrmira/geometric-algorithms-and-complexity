module

public import EpsNetsAnalysis.InducedTable
public import Mathlib.Algebra.Group.Fin.Basic

@[expose] public section

namespace EpsNets3D.DenseGrid
noncomputable section
open scoped Classical
open Finset

open BinaryGrid


abbrev Word (b h : ℕ) := Fin h → Fin b
abbrev Path (b h : ℕ) := Word b h × Fin b
abbrev Site (b h : ℕ) := Fin (h+1) × Word b h

variable {b h k : ℕ}

def pairDigit (i j : Fin b) : Cell := (2*i.val,2*j.val)

/-- 横坐标按低位到高位拼接，纵坐标反向拼接，每一段保留一个偶性位。 -/
def encode (k : ℕ) : {h : ℕ} → Word b h → Word b h → Cell
  | 0,_,_ => (0,0)
  | h+1,u,v => join (k+1) ((k+1)*h) (pairDigit (u 0) (v 0))
      (encode k (u ∘ Fin.succ) (v ∘ Fin.succ))

theorem digit_mem (hk : b ≤ 2^k) (i j : Fin b) : pairDigit i j ∈ cells (k+1) := by
  simp only [mem_cells,pairDigit,pow_succ]
  constructor <;> omega

theorem enc_mem (hk : b ≤ 2^k) (u v : Word b h) :
    encode k u v ∈ cells ((k+1)*h) := by
  induction h with
  | zero => simp [encode]
  | succ h ih =>
    rw [encode,Nat.mul_succ,Nat.add_comm]
    exact join_mem (digit_mem hk _ _) (ih _ _)

theorem enc_first (hk : b ≤ 2^k) (u v u' v' : Word b h) :
    (encode k u v).1 = (encode k u' v').1 ↔ u = u' := by
  induction h with
  | zero =>
    exact iff_of_true rfl (funext fun i => Fin.elim0 i)
  | succ h ih =>
    rw [encode,encode]
    constructor
    · intro e
      have h1 := split_join (digit_mem hk (u 0) (v 0)) (enc_mem hk (u ∘ Fin.succ) (v ∘ Fin.succ))
      have h2 := split_join (digit_mem hk (u' 0) (v' 0)) (enc_mem hk (u' ∘ Fin.succ) (v' ∘ Fin.succ))
      have e1 := (congrArg Prod.fst h1.1).symm.trans ((congrArg
        (fun i : ℕ => i % 2^(k+1)) e).trans (congrArg Prod.fst h2.1))
      have e2 := (congrArg Prod.fst h1.2).symm.trans ((congrArg
        (fun i : ℕ => i / 2^(k+1)) e).trans (congrArg Prod.fst h2.2))
      funext i
      cases i using Fin.cases with
      | zero => exact Fin.ext (Nat.eq_of_mul_eq_mul_left (by decide : 0 < 2) e1)
      | succ j => exact congrFun ((ih _ _ _ _).mp e2) j
    · rintro rfl
      simp only [join,pairDigit,(ih (u ∘ Fin.succ) (v ∘ Fin.succ) _ (v' ∘ Fin.succ)).mpr rfl]

theorem enc_mark (hk : b ≤ 2^k) (u v : Word b h) (i : ℕ) (hi : i ≤ h) :
    marked ((k+1)*h) ((k+1)*i) (encode k u v) := by
  induction h generalizing i with
  | zero => simp [show i = 0 by omega,encode,marked]
  | succ h ih =>
    have ha := digit_mem hk (u 0) (v 0)
    have hb := enc_mem hk (u ∘ Fin.succ) (v ∘ Fin.succ)
    rw [encode,Nat.mul_succ,Nat.add_comm]
    cases i with
    | zero =>
      have m := (mem_cells.mp (join_mem ha hb)).2
      simp only [marked,mul_zero,Nat.sub_zero,Nat.div_eq_of_lt m,pow_zero,Nat.div_one]
      simp [join,pairDigit,pow_succ,Nat.add_mod,Nat.mul_assoc,Nat.mul_comm,Nat.mul_left_comm]
    | succ i =>
      rw [Nat.mul_succ,Nat.add_comm ((k+1)*i)]
      by_cases e : i = 0
      · subst i
        simp only [mul_zero,add_zero,marked,Nat.add_sub_cancel_left]
        have x := congrArg Prod.fst (split_join ha hb).2
        have y := congrArg Prod.snd (split_join ha hb).1
        change (join _ _ _ _).1/2^(k+1) = _ at x
        change (join _ _ _ _).2/2^((k+1)*h) = _ at y
        rw [x,y]
        exact ⟨by simpa [marked] using (ih _ _ 0 (Nat.zero_le _)).1,by simp [pairDigit]⟩
      exact (mark_tail ha hb (Nat.mul_le_mul_left _ (by omega)) (by positivity)).mpr
        (ih _ _ i (by omega))


def mix (u v : Word b h) (i : ℕ) : Word b h :=
  fun j => if j.val < i then v j else u j

theorem enc_iff (hk : b ≤ 2^k) (u v w : Word b h) (i : ℕ) (hi : i ≤ h) :
    same ((k+1)*h) ((k+1)*i) (encode k u v) (encode k w w) ↔ mix u v i = w := by
  induction h generalizing i with
  | zero =>
    exact iff_of_true (by simp [same,encode]) (funext fun j => Fin.elim0 j)
  | succ h ih =>
    cases i with
    | zero =>
      rw [mul_zero,same_first (enc_mem hk _ _) (enc_mem hk _ _),enc_first hk]
      rw [show mix u v 0 = u by funext j; simp [mix]]
    | succ i =>
      rw [encode,encode,Nat.mul_succ,Nat.add_comm,Nat.mul_succ,Nat.add_comm ((k+1)*i),
        join_same (Nat.mul_le_mul_left _ (by omega)) (digit_mem hk _ _) (digit_mem hk _ _)
          (enc_mem hk _ _) (enc_mem hk _ _),ih _ _ _ i (by omega)]
      have e (j : Fin h) : mix u v (i+1) j.succ =
          mix (u ∘ Fin.succ) (v ∘ Fin.succ) i j := by simp [mix]
      constructor
      · rintro ⟨a,c⟩
        funext j
        cases j using Fin.cases with
        | zero =>
          simpa [mix] using (show v 0 = w 0 from
            Fin.ext (Nat.eq_of_mul_eq_mul_left (by decide : 0 < 2) a))
        | succ j => exact (e j).trans (congrFun c j)
      intro c
      have a : v 0 = w 0 := by simpa [mix] using congrFun c 0
      exact ⟨by simp [pairDigit,a],funext fun j => (e j).symm.trans (congrFun c j.succ)⟩

def walk (q : Path b h) (i : ℕ) : Word b h :=
  mix q.1 (fun j => q.1 j + q.2) i

def visit (q : Path b h) (x : Site b h) := walk q x.1.val = x.2

def leaf (k : ℕ) (q : Path b h) := encode k q.1 (fun j => q.1 j + q.2)
def node (k : ℕ) (x : Site b h) := row ((k+1)*h) ((k+1)*x.1.val) (encode k x.2 x.2)

theorem node_label (hk : b ≤ 2^k) (x : Site b h) : node k x ∈ labels ((k+1)*h) :=
  row_label (Nat.mul_le_mul_left _ (Nat.le_of_lt_succ x.1.isLt)) (enc_mem hk _ _)

theorem visit_iff (hk : b ≤ 2^k) (q : Path b h) (x : Site b h) :
    visit q x ↔ hit ((k+1)*h) (leaf k q) (node k x) := by
  have le := Nat.le_of_lt_succ x.1.isLt
  unfold node leaf visit walk
  rw [same_hit (row_hit (enc_mark hk x.2 x.2 x.1.val le))]
  exact (enc_iff hk _ _ _ _ le).symm

theorem shift_unique [NeZero b] (q r : Path b h) (i j : ℕ) (lt : i < j) (hj : j ≤ h)
    (ei : walk q i = walk r i) (ej : walk q j = walk r j) : q = r := by
  let p : Fin h := ⟨i,by omega⟩
  have a : q.1 p = r.1 p := by simpa [walk,mix,p] using congrFun ei p
  have c : q.1 p + q.2 = r.1 p + r.2 := by simpa [walk,mix,p,lt] using congrFun ej p
  rw [a] at c
  have e := add_left_cancel c
  refine Prod.ext (funext fun l => ?_) e
  have v := congrFun ei l
  by_cases h : l.val < i
  · exact add_right_cancel (b := r.2) (by simpa [walk,mix,h,e] using v)
  simpa [walk,mix,h] using v

theorem visit_unique [NeZero b] (q r : Path b h) (ne : q ≠ r) (x y : Site b h)
    (hx : visit q x) (hx' : visit r x) (hy : visit q y) (hy' : visit r y) : x = y := by
  have e := Eq.trans hx (Eq.symm hx')
  have f := Eq.trans hy (Eq.symm hy')
  rcases lt_trichotomy x.1.val y.1.val with l|l|l
  · exact (ne (shift_unique q r _ _ l (Nat.le_of_lt_succ y.1.isLt) e f)).elim
  · exact Prod.ext (Fin.ext l) ((Eq.symm hx).trans ((congrArg (walk q) l).trans hy))
  exact (ne (shift_unique q r _ _ l (Nat.le_of_lt_succ x.1.isLt) f e)).elim

theorem visits (q : Path b h) :
    (univ.filter (visit q)).card = h+1 := by
  have e : univ.filter (visit q) =
      univ.image (fun i : Fin (h+1) => (i,walk q i.val)) := by
    ext x
    obtain ⟨i,w⟩ := x
    simp [visit]
  rw [e,card_image_of_injective _ (fun _ _ h => (Prod.mk.inj h).1)]
  simp

end
end EpsNets3D.DenseGrid
