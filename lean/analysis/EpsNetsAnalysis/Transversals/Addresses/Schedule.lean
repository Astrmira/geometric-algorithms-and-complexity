module

public import EpsNetsAnalysis.Transversals.Addresses.Bits

@[expose] public section

namespace EpsNets3D.Transversals.Addresses
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n a b : ℕ}

abbrev Tree := Fin 16

def tree (x : Bits) : Tree := lo x 4

def expn (t : Tree) (n : ℕ) := 6+t.val+16*n

def size (t : Tree) (n : ℕ) : ℕ := 2 ^ expn t n

def base (t : Tree) (n : ℕ) := expn t n + 4 * size t n

def width (t : Tree) (n : ℕ) := base t n + 32 * size t n

def used (t : Tree) : ℕ → ℕ
  | 0 => 0
  | n+1 => used t n + width t n

def offset (t : Tree) (n : ℕ) := 4 + used t n

variable (t : Tree) (n : ℕ)

theorem size_pos : 0 < size t n := by unfold size;positivity

theorem size_big : 64 ≤ size t n := by
  change 2^6 ≤ 2^expn t n
  exact Nat.pow_le_pow_right (by decide) (by unfold expn;omega)

theorem size_next : size t (n+1) = 65536 * size t n := by
  unfold size
  rw [show expn t (n+1) = 16+expn t n by unfold expn;omega,pow_add]
  rfl

theorem width_bounds : size t n ≤ width t n ∧ width t n ≤ 37*size t n := by
  have h : expn t n < size t n := Nat.lt_two_pow_self
  unfold width base
  omega

theorem used_bound : used t n ≤ size t n := by
  induction n with
  | zero => simp [used]
  | succ n ih =>
    rw [used,size_next]
    have v := width_bounds t n
    omega

theorem used_lt : used t n < used t (n+1) := by
  have v := width_bounds t n
  have w := size_pos t n
  rw [used]
  omega

theorem used_mono : StrictMono (used t) := strictMono_nat_of_lt_succ (used_lt t)

theorem offset_next : offset t (n+1) = offset t n + width t n := by
  simp [offset,used,Nat.add_assoc]

theorem offset_ge : n ≤ offset t n := by
  have l : n ≤ used t n := (used_mono t).id_le n
  unfold offset
  omega

theorem size_from_offset : size t n ≤ 2097152*(offset t n + 1) := by
  cases n with
  | zero =>
    have h : size t 0 ≤ 2^21 := Nat.pow_le_pow_right (by decide) (by unfold expn;omega)
    omega
  | succ n =>
    rw [offset_next,size_next]
    have v := width_bounds t n
    omega

structure Resolution where
  t : Tree
  n : ℕ
  r : ℕ
  ok : r ≤ 32 * size t n

namespace Resolution

variable (L : Resolution)

def z := used L.t L.n + 4 * size L.t L.n + L.r
def len := offset L.t L.n + base L.t L.n + L.r

theorem length_eq : L.len = 4 + expn L.t L.n + L.z := by
  unfold len z offset base
  omega

theorem bounds : 4 * size L.t L.n ≤ L.z ∧ L.z ≤ 37 * size L.t L.n := by
  unfold z
  have := used_bound L.t L.n
  have := L.ok
  omega

end Resolution

/-- 每个足够大的分辨率由十六棵交错的树中的一层覆盖。 -/
theorem sweep (z : ℕ) (h : 512 ≤ z) : ∃ L : Resolution, L.z = z := by
  let j := Nat.log 2 z
  have v : 9 ≤ j := (Nat.le_log_iff_pow_le (by decide) (by omega)).mpr h
  let t : Tree := ⟨(j-9)%16,Nat.mod_lt _ (by decide)⟩
  let n := (j-9)/16
  have e : expn t n + 3 = j := by
    unfold expn t n
    simp only
    omega
  have u : 8 * size t n ≤ z := by
    have l : 2^j ≤ z := Nat.pow_log_le_self 2 (by omega)
    rw [←e,pow_add] at l
    unfold size
    omega
  have w : z < 16 * size t n := by
    have l : z < 2^(j+1) := Nat.lt_pow_succ_log_self (by decide) z
    rw [←e, Nat.add_assoc,pow_add] at l
    unfold size
    omega
  have s := used_bound t n
  exact ⟨⟨t,n,z-(used t n+4*size t n),by omega⟩, by unfold Resolution.z;simp only;omega⟩

end
end EpsNets3D.Transversals.Addresses
